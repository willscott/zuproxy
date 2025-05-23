import type { NextApiRequest, NextApiResponse } from 'next'
 
type ResponseData = {
  message: string
}
 
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
    if (req.query.method == "backend") {
        res.status(200).json({ message: process.env.BACKEND || '' })
    } else if (req.query.method == "route") {
        // TODO: secure/re-validate client ip source
        const backend = await fetch(process.env.BACKEND + "routes?secret=" + process.env.BACKEND_SECRET + "&src=" + req.query.src)
        if (backend.status !== 200) {
            res.status(500).json({ message: 'Error fetching routes from backend' })
          return
        }
        console.log('backend', backend)
        const txt = await backend.text()
        res.status(200).end(txt)
        return
    } else if (req.query.method == "ens") {
        // TODO: validate payload / signature

        const backend = await fetch(process.env.BACKEND + "provision?secret=" + process.env.BACKEND_SECRET + "&name=" + req.query.name + "&owner=" + req.query.src)
        if (backend.status !== 200) {
            res.status(500).json({ message: 'Error provisioning' })
          return
        }

        res.status(200).end("good")
        return
    } else if (req.query.method == "zupass") {
        // TODO: validate payload / signature

        const backend = await fetch(process.env.BACKEND + "provision?secret=" + process.env.BACKEND_SECRET + "&name=" + req.query.name + "&owner=" + req.query.src)
        if (backend.status !== 200) {
            res.status(500).json({ message: 'Error provisioning' })
          return
        }

        res.status(200).end("good")
        return
    } else if (req.query.method == "use") {
        const backend = await fetch(process.env.BACKEND + "use?secret=" + process.env.BACKEND_SECRET + "&dst=" + req.query.dst + "&src=" + req.query.src)
        if (backend.status !== 200) {
            res.status(500).json({ message: 'Error switching' })
          return
        }

        res.status(200).end("good")
        return
    }
  res.status(200).json({ message: 'Hello from Next.js!' })
}