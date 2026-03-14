import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { CreatePagoDto } from './dto/create-pago.dto';
import { Pago } from './models/pago';

@Controller('pagos')
export class PagosController {
    constructor(private pagosService: PagosService) {}

    @Get()
    getAll(): Pago[] {
        return this.pagosService.getAllPagos();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Pago {
        return this.pagosService.getPagoById(id);
    }

    @Post()
    create(@Body() nuevoPago: CreatePagoDto): Pago {   
        return this.pagosService.createPago(nuevoPago);
    }

    @Put(':id') 
    update(@Param('id') id: number, @Body() pagoActualizado: CreatePagoDto): Pago {
        return this.pagosService.updatePago(id, pagoActualizado);
    } 

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.pagosService.deletePago(id);
    }
}