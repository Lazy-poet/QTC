import { Server as SocketIOServer } from 'socket.io'
import { NextApiRequest, NextApiResponse } from 'next'
import { Server as NetServer } from 'http'
import { REFUNDS } from '@qtc-repo/common/constants'
import { upsertCustomer } from './upsert-cust'

export interface SessionData {
  lender: string
  year: string
  amount: string
  tax: REFUNDS
  images: string[]
}

export const config = {
  api: {
    bodyParser: false,
  },
}

const SocketHandler = (req: NextApiRequest, res: NextApiResponse) => {
  if (!(res.socket as any).server.io) {
    console.log('Socket is initializing')
    const httpServer: NetServer = (res.socket as any).server as any
    const io = new SocketIOServer(httpServer, {
      path: '/api/socket',
      transports: ['websocket'],
    })
    ;(res.socket as any).server.io = io

    io.on('connection', socket => {
      socket.on('join-session', (sessionId: string) => {
        if (sessionId) {
          socket.join(sessionId)
          console.log(`Client joined room: ${sessionId}`)
        }
      })

      socket.on('heartbeat', sessionId => {
        socket.broadcast.to(sessionId).emit('heartbeat')
      })

      socket.on('update-form', (sessionId: string, type, formData: SessionData[]) => {
        console.log('received update form request', sessionId)
        socket.broadcast.to(sessionId).emit('form-updated', type, formData)
      })
      socket.on('btn-click', (sessionId: string, btnId: string) => {
        console.log('received request to click button %s', btnId)
        socket.broadcast.to(sessionId).emit('btn-clicked', btnId)
      })
      socket.on('qr-scan', (sessionId: string) => {
        console.log('New QR Scan confirmed')
        socket.broadcast.to(sessionId).emit('qr-scanned')
      })
      socket.on('verify-email', async (sessionId: string) => {
        const { data } = await upsertCustomer(req, res, { link_code: sessionId, email_verified: true })
        if (data && data.email_verified) {
          socket.to(sessionId).emit('email-verified', sessionId)
        }
      })
      socket.on('disconnect', () => {
        console.log('Client disconnected')
      })
    })
  }
  res.end()
}

export default SocketHandler
