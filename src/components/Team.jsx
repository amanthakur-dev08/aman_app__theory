import React from 'react'

const Team = () => {

  const team = [
    {
      image: 'https://mohdshavezz.github.io/night/assets/img/team/team-1.jpg',
      name: 'Walter White',
      post: 'CHIEF EXECUTIVE OFFICER',
      text: 'Au dsbfs sfbsbis sbkjbgkjrbg jgbjsbgisg s loremjnkjbiv rhbriubeir fbwriufb Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur. esentium qui senda para.'
    },
    {
      image: 'https://mohdshavezz.github.io/night/assets/img/team/team-2.jpg',
      name: 'Sarah Jhonson',
      post: 'PRODUCT MANAGER',
      text: 'Repellat fugiat Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur. adipisci nemo illum nesciunt voluptas repellendus.'
    },
    {
      image: 'https://mohdshavezz.github.io/night/assets/img/team/team-3.jpg',
      name: 'William Anderson',
      post: 'CTO',
      text: 'Voluptas necessiUllamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur. tatibus occaecati quia. Earum totam consequuntur.'
    }
  ]

  return (
    <section className="team" id="team">

      <div className="container">

        <div className="heading">
          <h2>TEAM MEMBER</h2>
      
        </div>

        <div className="team-grid">

          {team.map((member, index) => (
            <div className="team-card" key={index}>

              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>

              <div className="team-info">

                <h3>{member.name}</h3>

                <span>{member.post}</span>

                <p>{member.text}</p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Team