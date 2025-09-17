import Image from 'next/image'

const HomePage = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center">Welcome to My Website</h2>
      <div className="flex justify-center">
        <Image
          src="/bhatti.jpg"
          alt="Hero"
          width={200}
          height={100}
          className="rounded shadow-lg"
        />
      </div>
      <p className="text-lg text-center max-w-2xl mx-auto">
        This is a simple homepage created using Next.js, TypeScript, and Tailwind CSS.
        It includes navigation, a hero image, and multiple pages with clean layout.
      </p>
    </div>
  )
}

export default HomePage
