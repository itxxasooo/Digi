let tsconfig = require("./tsconfig.json");

// Enunciados básicos
//     Muestra el identificador de la estación.
console.log(tsconfig.Id);
//     Muestra el nombre completo de la estación.
console.log(tsconfig.Nombre);
//     Muestra el estado actual de la estación.
console.log(tsconfig.Estado);
//     Indica si la estación permite reserva previa.
console.log(tsconfig.Reserva_previa);
//     Muestra la fecha de la última actualización.
console.log(tsconfig.ultima_actualizacion);
//     Muestra la dirección donde está ubicada.
console.log(tsconfig.ubicacion.direccion);
//     Muestra la ciudad de la estación.
console.log(tsconfig.ubicacion.ciudad);
//     Muestra la zona en la que se encuentra.
console.log(tsconfig.ubicacion.zona);
//     Muestra la moneda utilizada en las tarifas.
console.log(tsconfig.tarifas.modena);
//     Muestra el precio de desbloqueo.
console.log(tsconfig.tarifas["precio-desbloqueo"]);


//Enunciados intermedios

//     ¿Cuántas bicicletas hay registradas en la estación?
console.log(tsconfig.Bicicletas.length);
//     Muestra el código de la primera bicicleta.
console.log(tsconfig.Bicicletas[1].codigo);
//     Muestra el modelo de la segunda bicicleta.
console.log(tsconfig.Bicicletas[2].modelo);
//     Muestra el tipo de la tercera bicicleta.
console.log(tsconfig.Bicicletas[3].tipo);
//     Muestra el estado de la cuarta bicicleta.
console.log(tsconfig.Bicicletas[3].estado);
//     Muestra el porcentaje de batería de la primera bicicleta.
console.log(tsconfig.Bicicletas[1].bateria_pct);
//     Muestra el precio por minuto de la segunda bicicleta.
console.log(tsconfig.Bicicletas[2].precio_minuto);
//     Muestra el código y el modelo de la última bicicleta, cada uno en un console.log diferente.
console.log(tsconfig.Bicicletas[3].codigo);
console.log(tsconfig.Bicicletas[3].modelo);
//     Muestra la batería de la bicicleta que está en mantenimiento.
console.log(tsconfig.Bicicletas[3].bateria_pct);
//     Muestra el precio por minuto de la bicicleta de tipo "cargo".
console.log(tsconfig.Bicicleta[3].precio_minuto);


//Retos

//     Muestra por consola un array con todos los códigos de las bicicletas.
console.log(tsconfig.);
//     Muestra por consola un array solo con las bicicletas cuyo estado sea "disponible".
console.log(tsconfig.);
//     Muestra el código de la bicicleta que tiene mayor batería.
console.log(tsconfig.);
//     Indica si existe alguna bicicleta con batería inferior a 20%.
console.log(tsconfig.);
//     Calcula el precio medio por minuto de las cuatro bicicletas.
