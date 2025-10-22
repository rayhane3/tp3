import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bienvenue from './bienvenue';


function App() {
  return (
  
      <div className='app'>
            <h1>mon aplication react</h1>
             <Bienvenue nom="rayhane"/>
             <Compteur />
             <Formulaire/>
             <ListeCourses/>

        </div>
       
    
  );
}

function Compteur() {
  const [count, setCount] = useState(0);
  const incrementer=() =>setCount(count +1);
  const decrementer=() =>setCount(count -1);
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <h2>Compteur: {count}</h2>
      <button onClick={decrementer}> decrementer </button>
      <button onClick={incrementer}> incrementer</button>
    </div>
  );

}
function Formulaire() {
  const [nom,setNom]=useState("");
  const dirbonjour= () =>{
    if (nom.trim()=== ""){
      alert("entrer un nom svp");
    }
    else{
        alert(`Bonjour, ${nom} !`);
    }
  };
  return(
      <div style={{textAlign:"center",marginTop:"50px"}}>
        <input type="text" placeholder='your name' value={nom}
        onChange={(e) => setNom(e.target.value)}/>
        <button onClick={dirbonjour}> dire bonjour</button>
      </div>
  );
  
}



function ListeCourses() {
  const [articles, setArticles] = useState([]);
  const [nouvelArticle, setNouvelArticle] = useState("");

  const ajouterArticle = () => {
    if (nouvelArticle.trim() === "") {
      alert("Entrez un article !");
      return;
    }
    setArticles([...articles, nouvelArticle]);
   
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Liste des articles</h2>
      <input
        type="text"
        placeholder="Entrez un article"
        value={nouvelArticle}
        onChange={(e) => setNouvelArticle(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={ajouterArticle}>Ajouter</button>

      <ul style={{ marginTop: "20px", listStyleType: "none" }}>
        {articles.map((item, index) => (
          <li key={index} style={{ margin: "5px 0" }}>
             {item}
          </li>
        ))}
      </ul>
    </div>
  );
}




export default App;
