import './App.css'
import profileImage1 from './assets/robert_blue-150x150.jpg';
import profileImage2 from './assets/team-1.jpg';
import profileImage3 from './assets/team-2.jpg';
import profileImage4 from './assets/team-3.jpg';
import profileImage5 from './assets/twitter.png';
import profileImage6 from './assets/git.png';
import profileImage7 from './assets/in.png';
import ProfileCard from './component/ProfileCard';

function App() {

  return (
    <>
      <h1 className='title'>Me Taking The "Props" Challenge</h1>
      <section id='container'>
        <h2 className='subtitle'>Challenge 1:Profile Card</h2>
        <article className='profileCardWrapper'>
          <ProfileCard
            img={profileImage4}
            img1={profileImage5}
            img2={profileImage6}
            img3={profileImage7}
            firstname='Benjamin'
            name='Benjamin Adakole'
            role='Front-end developer'
            
          />
          <ProfileCard
            img={profileImage2}
            img1={profileImage5}
            img2={profileImage6}
            img3={profileImage7}
            firstname='Amanyi'
            name='Amanyi Adakole'
            role='ui/ux'

          />
          <ProfileCard
            img={profileImage3}
            img1={profileImage5}
            img2={profileImage6}
            img3={profileImage7}
            firstname='Blessed'
            name='Blessed Imoh'
            role='Backend Developer'

          />
          <ProfileCard
            img={profileImage1}
            img1={profileImage5}
            img2={profileImage6}
            img3={profileImage7}
            firstname='Veronica'
            name='Veronica Ejeh'
            role='FullStack Developer'

          />
          <ProfileCard
            img={profileImage3}
            img1={profileImage5}
            img2={profileImage6}
            img3={profileImage7}
            firstname='Mike'
            name='Mike Angelo'
            role='Data Analyst'

          />
        </article>
      </section>
    </>
  )
}

export default App
