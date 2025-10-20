import './App.css'
import Profile from './Profile';

const Profiles = [
  {
    name: "Albert Einstein",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW3esC9Pd3te6lCOjHAAfhOyTTxJOp4FnUuw&s",
    profession: "Physicist"
  },
  {
    name: "Leonardo da Vinci",
    image: "https://www.leonardodavinci.net/assets/img/leonardo-da-vinci.jpg",
    profession: "Artist & Inventor"
  },
  {
    name: "Lisa Fernandez",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_cCNC7z_ShQGf-g-AuxKCuIaQQBqHo4sdH_-FarbpZKNM-OcyY0LI-Ylv6XeP6QA6QrbVWwNvN5U8QE7syh5PqrMABc_WGeAKkT7wjaE",
    profession: "Athlete"
  }
];


export default function App() {
  return(
    <div className="profile-gallery">
      {Profiles.map((person, index) => (
        <Profile
          key={index}
          name={person.name}
          image={person.image}
          profession={person.profession}
        />
      ))}
    </div>
  );
}

