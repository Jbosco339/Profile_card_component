import React from 'react'

function ProfileCard({img,name,firstname,role,twitter,linkedin,youtube,contactLink,img1,img2,img3}) {
  function getRoleColor(role){
      if (role==='ui/ux')
        return'cyan';
      if (role==='FullStack Developer')
        return'indigo';
      if (role==='Front-end developer')
        return'yellow';
      if (role==='Backend Developer')
        return'blue';
      if (role==='Data Analyst')
        return'brown';
    }
 
  return (
    <div className='profileCardBox'>
            <div className='profileImgBox'>
              <img src={img} alt="" />
            </div><br />
            
            <h3>{name}</h3>
            <p style={{color:getRoleColor(role)}}>{role}</p><br />

            <ul className='socialIcon'>
              <li className='socialIconImg'><a href="https://x.com/benjaminkhole?s=11" target='_blank'><img src={img1} alt="icon" /></a></li>
              <li className='socialIconImg'><a href="https://facebook.com/benjamin.amanyi.1" target='_blank'><img src={img2} alt="icon" /></a></li>
              <li className='socialIconImg'><a href=""><img src={img3} alt="icon" /></a></li>
            </ul><br />
            <a href="" className='contactBtn'>Contact {firstname}</a>
          </div>
  )
}

export default ProfileCard