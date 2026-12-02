
//Servidor Backend
const URL = "http://127.0.0.1:5000";

export const obtenerEstudiantes= async()=> {
    const respuesta= await fetch(`${URL}/consultatodo`);
    if (!respuesta.ok){
        throw new Error("No se contesto la consulta")
    } 
    const datos = await respuesta.json();
    return datos.alumnos;
}

//servicio 2: Peticion para guardar estudiante
export const agregarEstudiante= async(nombre, carrera)=>{
    const formData = new FormData();
    formData.append("txtNombre", nombre);
    formData.append("txtCarrera", carrera);

    const respuesta = await fetch(`${URL}/guardarAlumno`, 
        {method: "POST", body:formData});
        
        if (!respuesta.ok){
        throw new Error("No se contesto el insert");
        } 

        return await respuesta.json();

}
//servicio 3: Peticion para eliminar estudiante
export const eliminarEstudiante= async(id)=>{
 const respuesta = await fetch(`${URL}/eliminarAlumno/${id}`, {method:"PUT"});    

    if (!respuesta.ok){
        throw new Error("No se contesto el delete");
        } 

        return await respuesta.json();
}