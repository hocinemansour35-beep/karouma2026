import path from 'path'
import { promises as fs } from 'fs'
export default async function handler(req,res){
  const jsonPath = path.join(process.cwd(),'data','products.json')
  const jsonData = await fs.readFile(jsonPath,'utf8')
  const products = JSON.parse(jsonData)
  res.status(200).json(products)
}
