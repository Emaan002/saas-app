import CampanionsCard from '@/components/CampanionsCard'
import CamponionsList from '@/components/CamponionsList'
import CTA from '@/components/CTA'

const Page = () => {
  return (
    <main>
      <h1>Popular companions</h1>
      <section className='home-section'>
        <CampanionsCard
          id="123"
          name="Neura the Brainy Explorer"
          topic='Science'
          duration={45}
          color="#ffda6e"
          subject="Science"        />
         <CampanionsCard
           id="456"
           name="Countsy the Number Wizard"
           topic='Maths'
           duration={30}
           subject='Maths'
           color="#e5d0ff"
        />
         <CampanionsCard
           id="789"
           name="Verba the Vacublary Builder"
           topic='English literature'
           duration={30}
           color="#bde7ff"
           subject='English'
        />
      </section>

      <section className='home-section'>
        <CamponionsList/>
        <CTA/>
      </section>
    </main>
  )
}

export default Page