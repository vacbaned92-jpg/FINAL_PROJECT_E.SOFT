const express = require('express');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const branches = await prisma.clinicBranch.findMany();
    res.json(branches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post('/', async (req, res) => {
  try {
    const { name, address, lat, lng, phone, workingHours } = req.body;
    const branch = await prisma.clinicBranch.create({
      data: { name, address, lat, lng, phone, workingHours }
    });
    res.status(201).json(branch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const branch = await prisma.clinicBranch.update({
      where: { id: Number(id) },
      data
    });
    res.json(branch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.clinicBranch.delete({ where: { id: Number(id) } });
    res.json({ message: 'Branch deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;