// Example records for the interactive walkthrough. No files or APIs are accessed.
export const demos = [
  {
    id: 'solicitud', label: 'Revisar una solicitud', source: 'Auxilio educativo · N.º 184',
    input: '“Adjunto mi formulario y la constancia de matrícula para solicitar el auxilio.”',
    task: 'Comparar los anexos con los tres requisitos del trámite.',
    check: 'Hay dos de tres documentos. Falta el comprobante de pago.',
    draft: 'Recibimos tu formulario y la constancia. Para continuar, adjunta el comprobante de pago.',
    review: 'Aprobar borrador',
    done: 'El borrador quedó listo para pedir el documento faltante. La solicitud sigue pendiente.',
  },
  {
    id: 'correo', label: 'Responder un correo', source: 'Bandeja de soporte · N.º 217',
    input: '“¿Dónde puedo descargar el estado de cuenta del mes pasado?”',
    task: 'Consultar la guía de la oficina virtual y redactar una respuesta.',
    check: 'La guía indica que el documento se descarga desde la cuenta de cada asociado.',
    draft: 'Ingresa a la oficina virtual, abre «Estados de cuenta», elige el mes y selecciona «Descargar PDF».',
    review: 'Aprobar respuesta',
    done: 'La respuesta quedó lista para revisión final en la bandeja de soporte.',
  },
  {
    id: 'registro', label: 'Actualizar un registro', source: 'Solicitud comercial · N.º 308',
    input: '“Ya recibimos la propuesta. Podemos revisarla con el equipo de compras el jueves.”',
    task: 'Buscar la oportunidad en el CRM y proponer un cambio de etapa.',
    check: 'La oportunidad figura como «Propuesta enviada». El cliente confirmó la recepción.',
    draft: 'Mover la oportunidad a «En revisión» y crear un recordatorio para confirmar la hora de la reunión.',
    review: 'Aprobar cambio',
    done: 'La oportunidad de ejemplo ahora aparece en «En revisión» con una tarea de seguimiento.',
  },
];
