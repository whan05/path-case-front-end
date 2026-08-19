const toneByLabel = {
  Aceptado: 'green',
  Activo: 'green',
  Passed: 'green',
  Rechazado: 'red',
  Failed: 'red',
  Inactivo: 'gray',
  Pendiente: 'yellow',
  'No disponible': 'gray',
  'N/A': 'gray',
  'Sin asignar': 'gray',
  'Sin validar': 'gray',
}

export function getBadgeTone(label) {
  return toneByLabel[label] || 'blue'
}
