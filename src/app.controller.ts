import { Controller, 
         Get, 
         Post,
         Patch,
         Delete  } from '@nestjs/common';


@Controller()
export class AppController {


  //Endpoint:
  //Un metodo de una clase 
  //que recibe una request
  //y puede enviar una response  
  @Get()
  getMensaje(): string {
    return "aqui se van a consultar datos";
  }

  @Post()     
  crear(): string {
      return "aqui se van a registrar datos"
  }

  @Patch()
  actualizar() : string {
       return "aqui se van a modificar datos"
  }

  @Delete()
  borrar() : string {
       return "aqui se van a eliminar datos"
  }



}
