import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import Bestsellers from '../components/Bestsellers'
import Ourpolicy from '../components/Ourpolicy'
import Newletterbox from '../components/Newletterbox'
const home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection/>
      <Bestsellers/>
      <Ourpolicy/>
      <Newletterbox/>
    </div>
  )
}

export default home
