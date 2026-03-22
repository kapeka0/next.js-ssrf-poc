'use server'

export async function sensitiveAction(formData: FormData) {
  console.log('sensitiveAction called, data:', formData.get('data'));
  // no return value — action signature must be void | Promise<void>
}
