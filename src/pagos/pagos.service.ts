import { Injectable } from '@nestjs/common';
import { Pago } from './models/pago';
import { CreatePagoDto } from './dto/create-pago.dto';

@Injectable()
export class PagosService {
    private pagosList: Pago[] = [];
    private idContador: number = 1;

    createPago(nuevoPagoDto: CreatePagoDto): Pago {
        const pago: Pago = {
            id: this.idContador,
            metodo: nuevoPagoDto.metodo,
            monto: nuevoPagoDto.monto,
            fecha: nuevoPagoDto.fecha
        };
        
        this.pagosList.push(pago);
        this.idContador += 1;
        
        return pago;
    }

    getAllPagos(): Pago[] {
        return this.pagosList;
    }

    getPagoById(id: number): Pago {
        return this.pagosList.find((pago) => pago.id == id)!; 
    }

    updatePago(id: number, pagoDto: CreatePagoDto): Pago {
        const pagoUpdate = this.getPagoById(id);
        if (pagoUpdate) {
            pagoUpdate.metodo = pagoDto.metodo;
            pagoUpdate.monto = pagoDto.monto;
            pagoUpdate.fecha = pagoDto.fecha;
        }
        return pagoUpdate;
    }

    deletePago(id: number): void {
        this.pagosList = this.pagosList.filter((pago) => pago.id != id);
    }
}