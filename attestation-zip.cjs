"use strict";
const fs = require("fs");
const path = require("path");

function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildAttestationZip(directory, responses, year) {
  const signed = responses.filter((item) => item.pdfUrl);
  if (!signed.length) throw Object.assign(new Error("Aucune attestation signée à télécharger."), { status: 404 });
  const files = [], central = [];
  let offset = 0;
  const seen = new Set();
  for (const item of signed) {
    const id = String(item.pharmacyId || "");
    if (!/^pharmacy-[\w-]+$/.test(id) || seen.has(id)) throw new Error("Identifiant d'attestation invalide ou dupliqué.");
    seen.add(id);
    const file = path.join(directory, `${id}.pdf`);
    if (!fs.existsSync(file)) throw Object.assign(new Error(`PDF manquant pour ${item.pharmacyName || id}. Export interrompu.`), { status: 409 });
    const data = fs.readFileSync(file);
    if (data.subarray(0, 5).toString() !== "%PDF-") throw new Error(`PDF invalide pour ${item.pharmacyName || id}.`);
    const label = String(item.pharmacyName || id).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 100);
    const name = Buffer.from(`attestation-${year}-${label}-${id}.pdf`, "utf8");
    const crc = crc32(data);
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(0x800, 6);
    header.writeUInt16LE(33, 12);
    header.writeUInt32LE(crc, 14);
    header.writeUInt32LE(data.length, 18);
    header.writeUInt32LE(data.length, 22);
    header.writeUInt16LE(name.length, 26);
    files.push(header, name, data);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x800, 8);
    entry.writeUInt16LE(33, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(name.length, 28);
    entry.writeUInt32LE(offset, 42);
    central.push(entry, name);
    offset += header.length + name.length + data.length;
  }
  const directoryBuffer = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(signed.length, 8);
  end.writeUInt16LE(signed.length, 10);
  end.writeUInt32LE(directoryBuffer.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...files, directoryBuffer, end]);
}
module.exports = { buildAttestationZip };
