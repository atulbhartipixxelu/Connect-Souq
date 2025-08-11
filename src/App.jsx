import './App.css'
import './assets/fonts/stylesheet.css'
import {HeroBanner,Header,Footer} from '@partials';
import {AboutUs, ColorCard, ContentCard, Agreement, Overview, Industries, PartnerLogo, WorldMap, HappyClients, SearchFilter, Networks, CaseStudies,BlogSection } from '@components'

import './assets/fonts/stylesheet.css'
function App() {
  return (
    <>
      <div className="App">

      <Header />
      <HeroBanner/>
      <AboutUs/>
      <ColorCard/>
      <ContentCard/>
      <SearchFilter/>
      <Networks/> 
      <Overview/>
      <Agreement/>
      <Industries/>
      <CaseStudies/>
      <PartnerLogo/>
      <HappyClients/>
      <WorldMap/>
      <BlogSection/>
      <Footer/> 

      </div>
    </>
  )
}

export default App
