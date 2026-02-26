import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('profiles').select('*').limit(1)

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">PostFlow</h1>
      {error ? (
        <p className="text-red-500">连接失败: {error.message}</p>
      ) : (
        <p className="text-green-500">Supabase连接成功！</p>
      )}
    </main>
  )
}