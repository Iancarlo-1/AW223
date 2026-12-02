
import "./App.css";
import {useState, useEffect} from "react";
import Estudiante from "./components/Estudiante";
import { obtenerEstudiantes, agregarEstudiante, eliminarEstudiante } from "./services/estudianteServices";

export default function App (){
  const [estudiantes,setEstudiantes]= useState([]);
  const [nombre,setNombre] = useState("");
  const [carrera,setCarrera] = useState("");

  const cargaEstudiantes = async()=>{
    try {
      const datos = await obtenerEstudiantes();
      setEstudiantes(datos)
    }catch(error){
      console.error(error)
    }

  };

  useEffect(()=>{cargaEstudiantes()},[]);

  //Manejador del envio del formulario
  const handleAgregar = async(e)=>{
    e.preventDefault();
    
    if (!nombre.trim() || !carrera.trim()){
      alert("Completa nomre y carrera");
      return;
    }

    try {
      await agregarEstudiante(nombre, carrera);
      setNombre("");
      setCarrera("");
      cargaEstudiantes();
    }catch(error){
      console.error(error);
    }
  };

  //Manejador para eliminar
  const handleEliminar = async(estudiante)=>{
    
    const confirmar= window.confirm(`Estas seguroNde eliminar a ${estudiante.nombre}`);
    if (!confirmar) return;

    try{
      await eliminarEstudiante(estudiante.id);
      cargaEstudiantes();
    }catch(error){
      console.error(error);
    }
  }



  return (
    <main className="contenedor">

      <h1>Listado de estudiantes</h1>
      <form onSubmit={handleAgregar}> 
        <input
        type="text" 
        placeholder="Escribe el nombre"
        value={nombre}
        onChange={(e)=>setNombre(e.target.value)}
        />
        <input 
        type="text" 
        placeholder="Carrera del estudiante"
        value={carrera}
        onChange={(e)=>setCarrera(e.target.value)}
        />
        <button type="submit"> Agregar </button>  
      </form>

      <h2>Estudiantes registrados</h2>
      <ul>
        {estudiantes.map((estudiante) => (
          <Estudiante 
          key={estudiante.id} 
          estudiante={estudiante} 
          onEliminar={handleEliminar}
          />
        ))}
      </ul>

      <p> Total de estudiantes: {estudiantes.length} </p>
    </main>
    
  );

}
