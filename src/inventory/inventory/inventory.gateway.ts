
import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';

import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },
})
export class InventoryGateway {
  @WebSocketServer()
  server: Server;

  notifyStockUpdated(product: any) {
    this.server.emit('stockUpdated', {
      productId: product.id,
      name: product.name,
      quantity: product.quantity,
      message: 'Product stock updated successfully.',
    });
  }
}
