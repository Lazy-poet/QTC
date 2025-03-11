import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import axios from 'axios'
import { createClient } from '@qtc-repo/common/supabase/server'
import { NextRequest } from 'next/server'

type ImageRequestBody = {
  images: string[]
  email: string
}

const createPDF = async (req: NextRequest) => {
  try {
    const supabase = await createClient()
    const { images, email } = (await req.json()) as ImageRequestBody
    if (!images || !Array.isArray(images) || images.length === 0) {
      return new Response(
        JSON.stringify({
          message: 'No images provided',
          error: true,
        }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }
    if (!email) {
      return new Response(
        JSON.stringify({
          message: 'User email is required',
          error: true,
        }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }

    console.log('Beginning PDF creation')
    const pdfDoc = await PDFDocument.create()

    const pageWidth = 595.28 // Width of A4 in points
    const pageHeight = 841.89 // Height of A4 in points
    const margin = 32
    const fontSize = 12
    const availableWidth = pageWidth - 2 * margin
    const availableHeight = pageHeight - 2 * margin

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica)

    for (let i = 0; i < images.length; i++) {
      let imageUrl = images[i]
      const pageNumberText = `${i + 1}`
      const response = await axios.get<ArrayBuffer>(imageUrl, { responseType: 'arraybuffer' })
      const imageBytes = response.data

      // Embed the image into the PDF
      const embeddedImage = await pdfDoc[imageUrl.toLowerCase().endsWith('.jpg') ? 'embedJpg' : 'embedPng'](imageBytes) // or embedPng for PNG format
      const { width, height } = embeddedImage.scale(1)
      const widthScaleFactor = availableWidth / width
      const heightScaleFactor = availableHeight / height
      const scaleFactor = Math.min(widthScaleFactor, heightScaleFactor)
      // Maintain aspect ratio while fitting to page width with margin
      const scaledWidth = width * scaleFactor
      const scaledHeight = height * scaleFactor
      const page = pdfDoc.addPage([pageWidth, pageHeight])
      console.log('page %s added to pdf', i)

      const y = margin + (availableHeight - scaledHeight) / 2 //(x,y) = (0,0) on page's bottom left and (100,100) on top right
      page.drawImage(embeddedImage, {
        x: (pageWidth - scaledWidth) / 2, // Center horizontally
        y,
        width: scaledWidth,
        height: scaledHeight,
      })
      const textWidth = font.widthOfTextAtSize(pageNumberText, fontSize)

      page.drawText(pageNumberText, {
        x: (pageWidth - textWidth) / 2, // Center horizontally
        y: (margin - fontSize) / 2, // in between the margin at the bottom
        size: fontSize,
        font: font,
        color: rgb(0, 0, 0), // Black text color
      })
    }

    // Serialize the PDF document to bytes
    const pdfBytes = await pdfDoc.save()

    const timestamp = Date.now()
    const fileName = `pdfs/${timestamp}-offer_letters.pdf`
    const storagePath = `${email ?? 'unnamed'}/${fileName}`

    console.log('UPLOADING PDF to storage')
    const { error } = await supabase.storage
      .from('offer-letters') // 'offer-letters' is the bucket name
      .upload(storagePath, new Blob([pdfBytes], { type: 'application/pdf' }))

    if (error) {
      throw new Error(`Error uploading PDF to Supabase: ${error.message}`)
    }

    // Get the public URL of the uploaded PDF
    const { data: publicUrlData } = supabase.storage.from('offer-letters').getPublicUrl(storagePath)

    if (!publicUrlData) {
      throw new Error(`Error getting public URL`)
    }
    const { publicUrl } = publicUrlData
    console.log('PDF creation complete')
    // Return the public URL of the uploaded PDF
    return new Response(
      JSON.stringify({
        message: 'Pdf successfully generated and uploaded',
        error: false,
        data: {
          url: publicUrl,
        },
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  } catch (error) {
    console.error('An error occurred: ', error)
    return new Response(
      JSON.stringify({ message: 'Error generating or uploading PDF', error: (error as Error).message }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  }
}

export async function POST(req: NextRequest) {
  return createPDF(req)
}
