import { BrandMark, FeatureCard } from '../../components/brand'

function AuthBrandPanel() {
  return (
    <div className="brand-panel">
      <div>
        <BrandMark />
        <div className="brand-copy">
          <p className="eyebrow eyebrow-on-dark">QA Management Platform</p>
          <h1>Centraliza tus casos de uso. Ejecuta. Evidencia. Traza.</h1>
          <p>
            Una interfaz estructurada para reemplazar el seguimiento manual de
            pruebas funcionales, de seguridad y rendimiento.
          </p>
          <div className="feature-grid">
            <FeatureCard
              code="01 / Centralizacion"
              text="Empresas, proyectos, modulos y casos de uso en un solo lugar."
            />
            <FeatureCard
              code="02 / Trazabilidad"
              text="Historial de ejecuciones, tester, fecha, notas y evidencia."
            />
            <FeatureCard
              code="03 / Seguridad"
              text="Acceso por JWT y permisos por proyecto."
            />
            <FeatureCard
              code="04 / Precision"
              text="Estados y validaciones independientes, sin ambiguedad."
            />
          </div>
        </div>
      </div>
      <small>Path Case Prototype - Functional / Security / Performance QA</small>
    </div>
  )
}

export default AuthBrandPanel
