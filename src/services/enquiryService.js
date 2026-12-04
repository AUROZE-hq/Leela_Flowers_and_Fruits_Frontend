import { siteConfig } from '../config/siteConfig'

export async function submitEnquiry(enquiry) {
  if (!siteConfig.enquiryApiEndpoint) {
    return { status: 'unconfigured' }
  }

  const response = await fetch(siteConfig.enquiryApiEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(enquiry),
  })

  if (!response.ok) {
    throw new Error(`Enquiry request failed with status ${response.status}`)
  }

  return { status: 'sent' }
}
