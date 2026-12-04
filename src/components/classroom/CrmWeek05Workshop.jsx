import { useState, useEffect } from "react";
import WorkshopDownloadButton from "./WorkshopDownloadButton";
import "../../styles/crmSemana05.css";

const LESSON = {
  courseId: "crm",
  number: 5,
  title: "Comunicación efectiva y automatizada",
};

const ERRORS = [
  {
    title: "Mensajes impersonales o genéricos",
    description:
      "El cliente percibe que está recibiendo un mensaje masivo sin relación con sus necesidades.",
  },
  {
    title: "Uso excesivo de tecnicismos",
    description:
      "El cliente no comprende el beneficio comercial porque el lenguaje es demasiado técnico.",
  },
  {
    title: "Falta de seguimiento",
    description:
      "La empresa pierde oportunidades al no establecer una comunicación posterior.",
  },
  {
    title: "Promesas incumplidas",
    description:
      "Se deteriora la confianza cuando la empresa promete resultados que no puede garantizar.",
  },
];

const GROUPS = [
  {
    name: "Grupo 1",
    messages: [
      "Estimado cliente, tenemos una nueva promoción para usted.",
      "Nuestro CRM cuenta con API RESTful, dashboards integrados y soporte multiplataforma.",
      "Enviar una cotización y no volver a contactar.",
      "Te lo entregamos mañana sin falta, pero llega tres días después.",
    ],
  },
  {
    name: "Grupo 2",
    messages: [
      "Apreciado usuario, lo invitamos a conocer nuestros nuevos productos.",
      "Implementamos una arquitectura basada en microservicios con integración bidireccional.",
      "Quedamos en hablar, pero no tuve respuesta.",
      "Le garantizamos que no habrá ningún retraso.",
    ],
  },
  {
    name: "Grupo 3",
    messages: [
      "Buen día, estamos ofreciendo descuentos en todos nuestros servicios este mes.",
      "El sistema ofrece un módulo ERP con flujo automatizado de KPIs escalables.",
      "Solo quería saber si revisó la propuesta.",
      "Su pedido llegará hoy en la tarde, cuando no es seguro.",
    ],
  },
  {
    name: "Grupo 4",
    messages: [
      "Le recordamos que puede contactarnos si necesita más información sobre nuestros planes.",
      "Hemos actualizado el backend para mejorar la latencia y la escalabilidad del sistema.",
      "Le recordamos que aún no hemos recibido respuesta.",
      "Le aseguro que todo estará listo antes de lo acordado.",
    ],
  },
];

const PRINCIPLES = ["Claridad", "Empatía", "Personalización", "Acción"];

const DYNAMIC_FIELDS = [
  {
    label: "Nombre del cliente",
    token: "{{nombre}}",
  },
  {
    label: "Empresa",
    token: "{{empresa}}",
  },
  {
    label: "Fecha de contacto",
    token: "{{fecha}}",
  },
];

const TEMPLATE_TYPES = [
  "Bienvenida",
  "Seguimiento comercial",
  "Seguimiento de cotización",
  "Fidelización",
  "Agradecimiento",
  "Recuperación de clientes",
];

const LAB_STEPS = [
  {
    title: "Preparar un contacto de prueba",
    time: "3 minutos",
    description:
      "Ingresa al CRM de Bitrix24. Crea o selecciona un contacto ficticio con nombre, empresa y correo de prueba autorizado.",
    expected: "Contacto de prueba correctamente registrado.",
  },
  {
    title: "Localizar el editor de correo",
    time: "3 minutos",
    description:
      "Abre la ficha del contacto y localiza la opción de correo electrónico. Comprueba si tu cuenta permite crear o utilizar plantillas.",
    expected: "Editor de correo disponible o limitación documentada.",
  },
  {
    title: "Crear una plantilla personalizada",
    time: "5 minutos",
    description:
      "Asigna un título, redacta el asunto y construye el mensaje utilizando los principios de claridad, empatía, personalización y acción.",
    expected:
      "Plantilla comercial redactada y guardada cuando la función esté disponible.",
  },
  {
    title: "Insertar campos dinámicos",
    time: "4 minutos",
    description:
      "Utiliza los campos disponibles en el editor de Bitrix24. Comprueba si el nombre y los demás datos se reemplazan correctamente.",
    expected: "Mensaje personalizado con datos del contacto.",
  },
  {
    title: "Realizar una prueba controlada",
    time: "3 minutos",
    description:
      "Revisa el resultado mediante vista previa o realiza un envío únicamente a una cuenta de prueba autorizada. No realices envíos masivos.",
    expected: "Vista previa o prueba de comunicación documentada.",
  },
  {
    title: "Documentar resultados",
    time: "2 minutos",
    description:
      "Registra las evidencias, identifica posibles errores y explica qué mejoras aplicarías antes de utilizar la plantilla con clientes reales.",
    expected: "Evidencias y análisis del funcionamiento.",
  },
];

function createInitialData() {
  return {
    team: "",
    group: "0",

    corrections: {},

    template: {
      title: "",
      type: "Bienvenida",
      client: "",
      company: "",
      date: "",
      subject: "",
      message: "",
      justification: "",
      trigger: "",
      stopCondition: "",
    },

    lab: LAB_STEPS.map(() => ({
      completed: false,
      evidence: "",
      observation: "",
    })),

    labReflection: "",
    limitation: "",
  };
}

function loadData(storageKey) {
  const initial = createInitialData();

  try {
    const saved = localStorage.getItem(storageKey);

    if (!saved) {
      return initial;
    }

    const parsed = JSON.parse(saved);

    return {
      ...initial,
      ...parsed,

      template: {
        ...initial.template,
        ...(parsed.template || {}),
      },

      corrections: parsed.corrections || {},

      lab: LAB_STEPS.map((_, index) => ({
        ...initial.lab[index],
        ...(parsed.lab?.[index] || {}),
      })),
    };
  } catch {
    return initial;
  }
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="crm05-field">
      <span>{label}</span>

      <input
        type={type}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <label className="crm05-field">
      <span>{label}</span>

      <textarea
        rows={rows}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

function Progress({ completed, total }) {
  const percentage = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="crm05-progress">
      <div className="crm05-progress-header">
        <span>Progreso de la actividad</span>

        <strong>
          {completed}/{total} · {percentage}%
        </strong>
      </div>

      <div
        className="crm05-progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="crm05-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function ActivityHeader({ number, title, description, duration, modality }) {
  return (
    <header className="crm05-header">
      <span className="crm05-eyebrow">
        CRM · SEMANA 05 · ACTIVIDAD {number}
      </span>

      <h2>{title}</h2>

      <p>{description}</p>

      <div className="crm05-tags">
        <span>{duration}</span>
        <span>{modality}</span>
        <span>Descarga PDF</span>
      </div>
    </header>
  );
}

function SaveStatus({ saved }) {
  return (
    <div className="crm05-save-status">
      <span
        className={
          saved ? "crm05-status-dot" : "crm05-status-dot crm05-status-error"
        }
      />

      {saved
        ? "Respuestas guardadas automáticamente en este navegador."
        : "No se pudo guardar localmente. Descarga tus respuestas antes de salir."}
    </div>
  );
}

function replaceFields(text, template) {
  const values = {
    nombre: template.client || "[Nombre no registrado]",
    empresa: template.company || "[Empresa no registrada]",
    fecha: template.date || "[Fecha no registrada]",
  };

  return (text || "").replace(
    /\{\{(nombre|empresa|fecha)\}\}/g,
    (_, key) => values[key],
  );
}

function WorkshopContent({ kind, studentName, storageKey }) {
  const [data, setData] = useState(() => loadData(storageKey));

  const [saved, setSaved] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));

      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [data, storageKey]);

  function updateField(field, value) {
    setData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function updateTemplate(field, value) {
    setData((previous) => ({
      ...previous,

      template: {
        ...previous.template,
        [field]: value,
      },
    }));
  }

  function updateCorrection(index, field, value) {
    setData((previous) => {
      const key = `${previous.group}-${index}`;

      const current = previous.corrections[key] || {
        message: "",
        reason: "",
        principles: [],
      };

      return {
        ...previous,

        corrections: {
          ...previous.corrections,

          [key]: {
            ...current,
            [field]: value,
          },
        },
      };
    });
  }

  function togglePrinciple(index, principle) {
    setData((previous) => {
      const key = `${previous.group}-${index}`;

      const current = previous.corrections[key] || {
        message: "",
        reason: "",
        principles: [],
      };

      const selected = current.principles || [];

      const principles = selected.includes(principle)
        ? selected.filter((item) => item !== principle)
        : [...selected, principle];

      return {
        ...previous,

        corrections: {
          ...previous.corrections,

          [key]: {
            ...current,
            principles,
          },
        },
      };
    });
  }

  function updateLab(index, field, value) {
    setData((previous) => ({
      ...previous,

      lab: previous.lab.map((step, position) =>
        position === index
          ? {
              ...step,
              [field]: value,
            }
          : step,
      ),
    }));
  }

  function insertToken(token) {
    setData((previous) => ({
      ...previous,

      template: {
        ...previous.template,

        message:
          previous.template.message +
          (previous.template.message ? " " : "") +
          token,
      },
    }));
  }

  async function copyMessage() {
    const text =
      `Asunto: ${replaceFields(data.template.subject, data.template)}\n\n` +
      replaceFields(data.template.message, data.template);

    try {
      await navigator.clipboard.writeText(text);

      setNotice("Mensaje personalizado copiado.");
    } catch {
      setNotice(
        "No fue posible copiar automáticamente. Selecciona el texto de la vista previa.",
      );
    }
  }

  const selectedGroup = GROUPS[Number(data.group)] || GROUPS[0];

  const corrections = ERRORS.map((_, index) => {
    return (
      data.corrections[`${data.group}-${index}`] || {
        message: "",
        reason: "",
        principles: [],
      }
    );
  });

  const completedCorrections = corrections.filter(
    (item) =>
      item.message.trim() && item.reason.trim() && item.principles.length > 0,
  ).length;

  const template = data.template;

  const templateChecks = [
    Boolean(template.title.trim()),
    Boolean(template.client.trim()),
    Boolean(template.company.trim()),
    Boolean(template.date),
    Boolean(template.subject.trim()),
    Boolean(template.message.trim()),
    DYNAMIC_FIELDS.every((field) => template.message.includes(field.token)),
    Boolean(template.justification.trim()),
    Boolean(template.trigger.trim()),
    Boolean(template.stopCondition.trim()),
  ];

  const completedTemplate = templateChecks.filter(Boolean).length;

  const completedLab = data.lab.filter(
    (step) => step.completed && step.evidence.trim() && step.observation.trim(),
  ).length;

  const hasStudent = Boolean(String(studentName || "").trim());

  // ==========================================
  // ACTIVIDAD 1: CORRECCIÓN DE MENSAJES
  // ==========================================

  if (kind === "crm05-message-correction") {
    const ready =
      hasStudent && data.team.trim() && completedCorrections === ERRORS.length;

    return (
      <div className="crm05-workshop">
        <ActivityHeader
          number="01"
          title="Transforma los mensajes comerciales"
          description="Analiza los errores de comunicación y conviértelos en mensajes persuasivos, profesionales y centrados en el cliente."
          duration="20 minutos"
          modality="Grupal"
        />

        <section className="crm05-card">
          <h3>Objetivo del taller</h3>

          <p>
            Aplicar los principios de comunicación persuasiva para resolver
            situaciones comerciales frecuentes.
          </p>

          <div className="crm05-instructions">
            <strong>Instrucciones</strong>

            <ol>
              <li>Selecciona el grupo asignado.</li>

              <li>Registra los nombres de los integrantes.</li>

              <li>Analiza los cuatro mensajes incorrectos.</li>

              <li>Redacta una versión persuasiva de cada mensaje.</li>

              <li>Identifica los principios utilizados.</li>

              <li>Justifica tus decisiones y descarga el PDF.</li>
            </ol>
          </div>

          <Field
            label="Integrantes del equipo"
            value={data.team}
            onChange={(value) => updateField("team", value)}
            placeholder="Nombres y apellidos"
          />

          <label className="crm05-field">
            <span>Grupo asignado</span>

            <select
              value={data.group}
              onChange={(event) => updateField("group", event.target.value)}
            >
              {GROUPS.map((group, index) => (
                <option key={group.name} value={String(index)}>
                  {group.name}
                </option>
              ))}
            </select>
          </label>

          <Progress completed={completedCorrections} total={ERRORS.length} />
        </section>

        {ERRORS.map((error, index) => {
          const answer = corrections[index];

          return (
            <section className="crm05-card" key={error.title}>
              <div className="crm05-card-heading">
                <span className="crm05-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{error.title}</h3>
                  <p>{error.description}</p>
                </div>
              </div>

              <div className="crm05-incorrect">
                <span>MENSAJE INCORRECTO</span>

                <p>{selectedGroup.messages[index]}</p>
              </div>

              <TextArea
                label="Mensaje persuasivo"
                value={answer.message}
                onChange={(value) => updateCorrection(index, "message", value)}
                placeholder="Redacta una versión mejorada del mensaje..."
              />

              <div className="crm05-field">
                <span>Principios de comunicación aplicados</span>

                <div className="crm05-checkbox-grid">
                  {PRINCIPLES.map((principle) => (
                    <label className="crm05-check-option" key={principle}>
                      <input
                        type="checkbox"
                        checked={answer.principles.includes(principle)}
                        onChange={() => togglePrinciple(index, principle)}
                      />

                      <span>{principle}</span>
                    </label>
                  ))}
                </div>
              </div>

              <TextArea
                label="Justificación de la corrección"
                value={answer.reason}
                onChange={(value) => updateCorrection(index, "reason", value)}
                placeholder="Explica por qué tu mensaje genera mayor confianza y facilita una acción comercial."
                rows={3}
              />
            </section>
          );
        })}

        <SaveStatus saved={saved} />

        <section className="crm05-delivery">
          <h3>Entregable del taller</h3>

          <p>
            Documento con los cuatro mensajes originales, sus correcciones,
            principios aplicados y justificaciones.
          </p>

          {!ready && (
            <div className="crm05-warning">
              Completa los cuatro casos y registra los integrantes antes de entregar el PDF en Moodle.
            </div>
          )}

          <WorkshopDownloadButton
            studentName={studentName}
            lesson={LESSON}
            title="Actividad 1: Comunicación comercial persuasiva"
            answers={{
              Grupo: selectedGroup.name,

              Integrantes: data.team,

              ...Object.fromEntries(
                ERRORS.flatMap((error, index) => {
                  const prefix = `CASO ${index + 1}: ${error.title}`;

                  return [
                    [
                      `${prefix} - Mensaje original`,
                      selectedGroup.messages[index],
                    ],
                    [
                      `${prefix} - Mensaje corregido`,
                      corrections[index].message,
                    ],
                    [
                      `${prefix} - Principios`,
                      corrections[index].principles.join(", "),
                    ],
                    [`${prefix} - Justificación`, corrections[index].reason],
                  ];
                }),
              ),

              "Casos completos": `${completedCorrections} de 4`,
            }}
          />
        </section>
      </div>
    );
  }

  // ==========================================
  // ACTIVIDAD 2: CONSTRUCTOR DE PLANTILLAS
  // ==========================================

  if (kind === "crm05-template-builder") {
    const ready = hasStudent && completedTemplate === templateChecks.length;

    return (
      <div className="crm05-workshop">
        <ActivityHeader
          number="02"
          title="Constructor de plantillas CRM"
          description="Diseña un mensaje comercial reutilizable y comprueba cómo los campos dinámicos personalizan la comunicación."
          duration="15 minutos"
          modality="Individual"
        />

        <section className="crm05-card">
          <h3>Contexto empresarial</h3>

          <p>
            Tu empresa necesita responder a diferentes clientes sin redactar
            cada correo desde cero. Debes construir una plantilla reutilizable
            que mantenga un tono humano y profesional.
          </p>

          <div className="crm05-info">
            Los campos dinámicos de este constructor son simulados. En Bitrix24
            debes utilizar los campos que ofrece su editor.
          </div>

          <Progress
            completed={completedTemplate}
            total={templateChecks.length}
          />
        </section>

        <div className="crm05-two-columns">
          <section className="crm05-card">
            <h3>Configuración de la plantilla</h3>

            <Field
              label="Nombre de la plantilla"
              value={template.title}
              onChange={(value) => updateTemplate("title", value)}
              placeholder="Ej. Seguimiento comercial"
            />

            <label className="crm05-field">
              <span>Tipo de mensaje</span>

              <select
                value={template.type}
                onChange={(event) => updateTemplate("type", event.target.value)}
              >
                {TEMPLATE_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>

            <Field
              label="Nombre del cliente de prueba"
              value={template.client}
              onChange={(value) => updateTemplate("client", value)}
              placeholder="Ej. Carlos"
            />

            <Field
              label="Empresa"
              value={template.company}
              onChange={(value) => updateTemplate("company", value)}
              placeholder="Ej. Nova Comercial"
            />

            <Field
              label="Fecha de contacto"
              type="date"
              value={template.date}
              onChange={(value) => updateTemplate("date", value)}
            />

            <Field
              label="Asunto del correo"
              value={template.subject}
              onChange={(value) => updateTemplate("subject", value)}
              placeholder="Escribe un asunto claro..."
            />

            <div className="crm05-field">
              <span>Insertar campos dinámicos</span>

              <div className="crm05-token-list">
                {DYNAMIC_FIELDS.map((field) => (
                  <button
                    type="button"
                    className="crm05-token"
                    key={field.token}
                    onClick={() => insertToken(field.token)}
                  >
                    + {field.label}
                  </button>
                ))}
              </div>
            </div>

            <TextArea
              label="Cuerpo del mensaje"
              value={template.message}
              onChange={(value) => updateTemplate("message", value)}
              placeholder="Hola {{nombre}}, gracias por tu interés..."
              rows={9}
            />

            <div className="crm05-info">
              Utiliza los tres campos dinámicos en el mensaje y comprueba su
              resultado.
            </div>
          </section>

          <section className="crm05-card">
            <h3>Vista previa del correo</h3>

            <div className="crm05-email">
              <div className="crm05-email-header">
                <div className="crm05-avatar">
                  {template.client
                    ? template.client.charAt(0).toUpperCase()
                    : "C"}
                </div>

                <div>
                  <strong>{template.client || "Cliente de prueba"}</strong>

                  <small>{template.company || "Empresa del cliente"}</small>
                </div>
              </div>

              <div className="crm05-email-subject">
                <span>ASUNTO</span>

                <strong>
                  {replaceFields(template.subject, template) || "Sin asunto"}
                </strong>
              </div>

              <div className="crm05-email-body">
                {replaceFields(template.message, template) ||
                  "El mensaje personalizado aparecerá aquí."}
              </div>
            </div>

            <button
              type="button"
              className="crm05-button"
              onClick={copyMessage}
              disabled={!template.message.trim()}
            >
              Copiar mensaje personalizado
            </button>

            {notice && (
              <p className="crm05-copy-notice" role="status">
                {notice}
              </p>
            )}

            <h3>Validación de campos</h3>

            {DYNAMIC_FIELDS.map((field) => {
              const used = template.message.includes(field.token);

              return (
                <div className="crm05-validation-row" key={field.token}>
                  <span>{field.label}</span>

                  <strong className={used ? "crm05-valid" : "crm05-pending"}>
                    {used ? "Incluido" : "Pendiente"}
                  </strong>
                </div>
              );
            })}
          </section>
        </div>

        <section className="crm05-card">
          <h3>Diseño de la estrategia de comunicación</h3>

          <TextArea
            label="Justificación del mensaje"
            value={template.justification}
            onChange={(value) => updateTemplate("justification", value)}
            placeholder="Explica cómo aplicaste claridad, empatía, personalización y acción."
          />

          <TextArea
            label="Condición para enviar el mensaje"
            value={template.trigger}
            onChange={(value) => updateTemplate("trigger", value)}
            placeholder="Ej. Después de registrar una reunión comercial con el cliente."
            rows={3}
          />

          <TextArea
            label="Condición para detener el seguimiento"
            value={template.stopCondition}
            onChange={(value) => updateTemplate("stopCondition", value)}
            placeholder="Ej. Cuando el cliente responde, rechaza la propuesta o solicita no recibir mensajes."
            rows={3}
          />

          <div className="crm05-info">
            Estas condiciones representan el diseño de una posible
            automatización. Este constructor no realiza envíos ni activa reglas
            en Bitrix24.
          </div>
        </section>

        <SaveStatus saved={saved} />

        <section className="crm05-delivery">
          <h3>Descarga tu plantilla</h3>

          <p>
            El PDF incluye la configuración, el mensaje original con campos
            dinámicos, la vista previa y la estrategia de seguimiento.
          </p>

          {!ready && (
            <div className="crm05-warning">
              Completa los diez requisitos de la plantilla antes de realizar la entrega definitiva.
            </div>
          )}

          <WorkshopDownloadButton
            studentName={studentName}
            lesson={LESSON}
            title="Actividad 2: Constructor de plantillas CRM"
            answers={{
              "Nombre de la plantilla": template.title,

              "Tipo de mensaje": template.type,

              "Cliente de prueba": template.client,

              Empresa: template.company,

              "Fecha de contacto": template.date,

              "Asunto original": template.subject,

              "Mensaje con campos dinámicos": template.message,

              "Asunto personalizado": replaceFields(
                template.subject,
                template,
              ),

              "Vista previa personalizada": replaceFields(
                template.message,
                template,
              ),

              Justificación: template.justification,

              "Condición de envío": template.trigger,

              "Condición de detención": template.stopCondition,

              "Tipo de práctica": "Simulación académica",
            }}
          />
        </section>
      </div>
    );
  }

  // ==========================================
  // ACTIVIDAD 3: LABORATORIO BITRIX24
  // ==========================================

  if (kind === "crm05-bitrix-lab") {
    const ready =
      hasStudent &&
      data.team.trim() &&
      completedLab === LAB_STEPS.length &&
      data.labReflection.trim();

    return (
      <div className="crm05-workshop">
        <ActivityHeader
          number="03"
          title="Laboratorio práctico en Bitrix24"
          description="Implementa una plantilla comercial en el CRM, comprueba su personalización y registra las evidencias del proceso."
          duration="20 minutos"
          modality="Grupal con participación individual"
        />

        <section className="crm05-card">
          <h3>Objetivo del laboratorio</h3>

          <p>
            Aplicar los conocimientos de comunicación persuasiva y
            personalización mediante la creación y prueba de una plantilla
            comercial en Bitrix24.
          </p>

          <Field
            label="Integrantes del equipo"
            value={data.team}
            onChange={(value) => updateField("team", value)}
            placeholder="Nombres de los integrantes"
          />

          <div className="crm05-resource">
            <div>
              <strong>Bitrix24 CRM</strong>

              <p>Ingresa a tu espacio de trabajo académico.</p>
            </div>

            <a
              href="https://www.bitrix24.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir Bitrix24
            </a>
          </div>

          <div className="crm05-info">
            La disponibilidad de plantillas, campos dinámicos y envío de correos
            depende de la configuración, permisos y plan de Bitrix24. Si una
            función no está disponible, documenta la limitación y utiliza el
            constructor académico de la actividad anterior.
          </div>

          <Progress completed={completedLab} total={LAB_STEPS.length} />
        </section>

        {LAB_STEPS.map((step, index) => {
          const answer = data.lab[index];

          return (
            <section className="crm05-card" key={step.title}>
              <div className="crm05-card-heading">
                <span className="crm05-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <small className="crm05-step-time">{step.time}</small>

                  <h3>{step.title}</h3>
                </div>
              </div>

              <p>{step.description}</p>

              <div className="crm05-expected">
                <strong>Resultado esperado</strong>
                <p>{step.expected}</p>
              </div>

              <Field
                label="Referencia de evidencia"
                value={answer.evidence}
                onChange={(value) => updateLab(index, "evidence", value)}
                placeholder="Nombre de captura, enlace autorizado o evidencia de la alternativa"
              />

              <TextArea
                label="Observaciones y resultado obtenido"
                value={answer.observation}
                onChange={(value) => updateLab(index, "observation", value)}
                placeholder="Describe qué realizaste, qué resultado obtuviste o qué limitación encontraste."
                rows={3}
              />

              <label className="crm05-completed">
                <input
                  type="checkbox"
                  checked={answer.completed}
                  onChange={(event) =>
                    updateLab(index, "completed", event.target.checked)
                  }
                />

                <span>Etapa realizada y documentada</span>
              </label>
            </section>
          );
        })}

        <section className="crm05-card">
          <h3>Análisis de resultados</h3>

          <TextArea
            label="Limitaciones técnicas encontradas"
            value={data.limitation}
            onChange={(value) => updateField("limitation", value)}
            placeholder="Indica si existieron problemas de permisos, plan, correo o campos dinámicos."
          />

          <TextArea
            label="Conclusión del laboratorio"
            value={data.labReflection}
            onChange={(value) => updateField("labReflection", value)}
            placeholder="Explica cómo utilizarías estas plantillas en tu proyecto CRM y qué controles implementarías antes de automatizar los mensajes."
            rows={5}
          />
        </section>

        <SaveStatus saved={saved} />

        <section className="crm05-delivery">
          <h3>Entrega del laboratorio</h3>

          <p>
            Descarga el informe de las seis etapas. Adjunta por separado las
            capturas de pantalla correspondientes en Moodle.
          </p>

          {!ready && (
            <div className="crm05-warning">
              Completa las seis etapas, registra las evidencias y los integrantes, y redacta la conclusión antes de entregar el laboratorio.
            </div>
          )}

          <WorkshopDownloadButton
            studentName={studentName}
            lesson={LESSON}
            title="Actividad 3: Laboratorio de plantillas en Bitrix24"
            answers={{
              Integrantes: data.team,

              ...Object.fromEntries(
                LAB_STEPS.flatMap((step, index) => {
                  const prefix = `ETAPA ${index + 1}: ${step.title}`;

                  return [
                    [`${prefix} - Tiempo`, step.time],
                    [`${prefix} - Actividad`, step.description],
                    [`${prefix} - Resultado esperado`, step.expected],
                    [`${prefix} - Evidencia`, data.lab[index].evidence],
                    [
                      `${prefix} - Observaciones`,
                      data.lab[index].observation,
                    ],
                    [
                      `${prefix} - Estado`,
                      data.lab[index].completed ? "Documentada" : "Pendiente",
                    ],
                  ];
                }),
              ),

              "Limitaciones técnicas":
                data.limitation || "No se registraron limitaciones.",

              Conclusión: data.labReflection,

              "Etapas documentadas": `${completedLab} de ${LAB_STEPS.length}`,
            }}
          />
        </section>
      </div>
    );
  }

  return (
    <div className="crm05-workshop">
      <div className="crm05-warning">
        <strong>Actividad CRM de Semana 5 no reconocida.</strong>

        <p>Identificador recibido: {kind || "Sin definir"}</p>
      </div>
    </div>
  );
}

export default function CrmWeek05Workshop({ kind, lessonId, studentName }) {
  const storageKey =
    "aula:crm:semana05:" +
    encodeURIComponent(lessonId || "crm-semana-05") +
    ":" +
    encodeURIComponent(String(studentName || "invitado").trim());

  return (
    <WorkshopContent
      key={storageKey}
      kind={kind}
      studentName={studentName}
      storageKey={storageKey}
    />
  );
}
