/** Casos ficticios de Workspace. Cada tarea tiene una entrada, una revisión y un resultado local. */
export const simulaciones = [
  {
    id: 'solicitud',
    etiqueta: 'Revisar una solicitud',
    origen: 'Auxilio educativo · N.º 184',
    entrada: '“Adjunto mi formulario y la constancia de matrícula para solicitar el auxilio.”',
    tarea: 'Comparar los anexos con los tres requisitos del trámite.',
    verificacion: 'Hay dos de tres documentos. Falta el comprobante de pago.',
    borrador:
      'Recibimos tu formulario y la constancia. Para continuar, adjunta el comprobante de pago.',
    aprobacion: 'Aprobar borrador',
    resultado:
      'El borrador quedó listo para pedir el documento faltante. La solicitud sigue pendiente.',
  },
  {
    id: 'correo',
    etiqueta: 'Responder un correo',
    origen: 'Bandeja de soporte · N.º 217',
    entrada: '“¿Dónde puedo descargar el estado de cuenta del mes pasado?”',
    tarea: 'Consultar la guía de la oficina virtual y redactar una respuesta.',
    verificacion: 'La guía indica que el documento se descarga desde la cuenta de cada asociado.',
    borrador:
      'Ingresa a la oficina virtual, abre «Estados de cuenta», elige el mes y selecciona «Descargar PDF».',
    aprobacion: 'Aprobar respuesta',
    resultado: 'La respuesta quedó lista para revisión final en la bandeja de soporte.',
  },
  {
    id: 'registro',
    etiqueta: 'Actualizar un registro',
    origen: 'Solicitud comercial · N.º 308',
    entrada: '“Ya recibimos la propuesta. Podemos revisarla con el equipo de compras el jueves.”',
    tarea: 'Buscar la oportunidad en el CRM y proponer un cambio de etapa.',
    verificacion:
      'La oportunidad figura como «Propuesta enviada». El cliente confirmó la recepción.',
    borrador:
      'Mover la oportunidad a «En revisión» y crear un recordatorio para confirmar la hora de la reunión.',
    aprobacion: 'Aprobar cambio',
    resultado:
      'La oportunidad de ejemplo ahora aparece en «En revisión» con una tarea de seguimiento.',
  },
];
