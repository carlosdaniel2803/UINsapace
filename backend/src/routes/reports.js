import { Router } from "express";
import { query } from "../db.js";
import { requireAuth, requirePermission } from "../middleware/auth.js";
import { asString } from "../utils/validate.js";

const router = Router();
router.use(requireAuth);

const STATUSES = ["pendiente", "en_proceso", "resuelto"];

// POST /api/reports  { room_name, description }
// El salón lo escribe el usuario; si coincide con uno registrado se enlaza.
router.post(
  "/",
  requirePermission("reports.create"),
  async (req, res, next) => {
    try {
      const roomName = asString(req.body.room_name).trim().replace(/\s+/g, " ");
      const description = asString(req.body.description).trim();

      if (roomName.length < 2)
        return res.status(400).json({ error: "Escribe el salón del reporte" });
      if (roomName.length > 150)
        return res
          .status(400)
          .json({
            error:
              "El nombre del salón es demasiado largo (máx. 150 caracteres)",
          });
      if (description.length < 5)
        return res
          .status(400)
          .json({ error: "Describe la anomalía (mínimo 5 caracteres)" });

      const result = await query(
        `INSERT INTO reports (room_id, room_name, user_id, description)
         VALUES (
           (SELECT id FROM rooms WHERE lower(name) = lower($1) AND active LIMIT 1),
           $1, $2, $3
         )
         RETURNING id`,
        [roomName, req.user.id, description],
      );

      res.status(201).json({ id: result.rows[0].id });
    } catch (err) {
      next(err);
    }
  },
);

// GET /api/reports[?status=pendiente]  -> historial, más recientes primero
router.get(
  "/",
  requirePermission("reports.view_history"),
  async (req, res, next) => {
    try {
      const { status } = req.query;
      if (status && !STATUSES.includes(status))
        return res.status(400).json({ error: "Estado inválido" });

      const { rows } = await query(
        `SELECT rp.id, rp.description, rp.status, rp.resolution_notes,
              rp.created_at, rp.resolved_at,
              COALESCE(rm.name, rp.room_name) AS room_name, u.name AS user_name
       FROM reports rp
       LEFT JOIN rooms rm ON rm.id = rp.room_id
       JOIN users u  ON u.id = rp.user_id
       WHERE ($1::report_status IS NULL OR rp.status = $1)
       ORDER BY (rp.status = 'resuelto'), rp.created_at DESC`,
        [status || null],
      );
      res.json({ reports: rows });
    } catch (err) {
      next(err);
    }
  },
);

// PATCH /api/reports/:id/status  { status, resolution_notes? }
router.patch("/:id/status", async (req, res, next) => {
  try {
    const perms = req.user.permissions;
    if (
      !perms.includes("reports.update_status") &&
      !perms.includes("reports.manage")
    )
      return res
        .status(403)
        .json({ error: "No tienes permiso para esta acción" });
    if (!/^\d+$/.test(req.params.id))
      return res.status(400).json({ error: "Id inválido" });

    const { status, resolution_notes } = req.body;
    if (!STATUSES.includes(status))
      return res.status(400).json({ error: "Estado inválido" });

    const result = await query(
      `UPDATE reports
       SET status = $2, resolution_notes = COALESCE($3, resolution_notes)
       WHERE id = $1`,
      [req.params.id, status, asString(resolution_notes).trim() || null],
    );
    if (result.rowCount === 0)
      return res.status(404).json({ error: "Reporte no encontrado" });

    res.json({ message: "Estado actualizado" });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/reports/:id
router.delete(
  "/:id",
  requirePermission("reports.manage"),
  async (req, res, next) => {
    try {
      if (!/^\d+$/.test(req.params.id))
        return res.status(400).json({ error: "Id inválido" });
      const result = await query("DELETE FROM reports WHERE id = $1", [
        req.params.id,
      ]);
      if (result.rowCount === 0)
        return res.status(404).json({ error: "Reporte no encontrado" });
      res.json({ message: "Reporte eliminado" });
    } catch (err) {
      next(err);
    }
  },
);

export default router;
