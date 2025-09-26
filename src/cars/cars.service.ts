import { Injectable } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { Car } from './entities/car.entity';

@Injectable()
export class CarsService {

  //Establecer el origen de 
  //datos como un arreglo: 
  private carros: Car[] = [
    new Car(1,"Toyota Celica",new Date(),"WER-456",true)
    ,
    new Car(2, "Hyundai ATOS" , new Date() , "GTY-654" , true)
  ];

  create(createCarDto: CreateCarDto) {
    return 'This action adds a new car';
  }

  findAll() {
    return this.carros;
  }

  findOne(id: number) {
    return this.carros.find(function(carro){
      return carro.id === id
    })
  }

  update(id: number, updateCarDto: UpdateCarDto) {
    return `This action updates a #${id} car`;
  }

  remove(id: number) {
      this.carros = this.
                    carros.
                    filter(function(carro){
           return carro.id !== id
      })
  }
}
