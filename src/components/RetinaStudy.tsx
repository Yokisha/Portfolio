import { CaseViewer } from './CaseViewer'
import { Publication } from './Publication'
import { Reveal } from './Reveal'
import { ScoreChart } from './ScoreChart'
import { YNetDiagram } from './YNetDiagram'

export function RetinaStudy() {
  return (
    <section className="shell py-20 lg:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.015em]">
            Finding fluid in retinal scans
          </h2>
          <p className="mt-6 max-w-[58ch]">
            Fluid in the retina is a sign of diabetic macular edema, which can damage sight. Marking it by hand is slow, so
            our team compared three networks that outline it automatically, trained from 400 scans annotated pixel by pixel.
          </p>
          <p className="mt-4 max-w-[58ch] text-soft">
            I am the second author. I proposed the project, designed the Y-Net variant, wrote most of the code and
            annotated the images with help from teammates.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <CaseViewer />
        </Reveal>
      </div>

      <div className="mt-16 grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h3 className="text-[1.75rem] leading-tight">One encoder, two decoders</h3>
          <p className="mt-3 mb-6 max-w-[60ch] text-soft">
            Small fluid pockets sit inside a much larger swollen region. My Y-Net variant reads the scan once, then gives
            each target its own decoder. Numbers show feature channels.
          </p>
          <YNetDiagram />
        </div>
        <div>
          <h3 className="mb-3 text-[1.75rem] leading-tight">How the models compare</h3>
          <ScoreChart />
        </div>
      </div>

      <Reveal className="mt-12">
        <Publication />
      </Reveal>
    </section>
  )
}
