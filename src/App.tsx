import { useState } from 'react'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  const categories = [
    {
      name: 'Recent',
      posts: [
        {
          id: 1,
          title: 'Welcome to your new app!',
          content: 'This is a demo of Vite + React + TailwindCSS + HeadlessUI',
        },
        {
          id: 2,
          title: 'TailwindCSS is working',
          content: 'You can see the beautiful styling powered by TailwindCSS.',
        },
      ],
    },
    {
      name: 'Popular',
      posts: [
        {
          id: 1,
          title: 'HeadlessUI Components',
          content: 'These tabs are powered by HeadlessUI for accessible components.',
        },
        {
          id: 2,
          title: 'Modern Development Stack',
          content: 'Fast development with Vite, type safety with TypeScript.',
        },
      ],
    },
    {
      name: 'Trending',
      posts: [
        {
          id: 1,
          title: 'Ready to build',
          content: 'Your development environment is now ready to go!',
        },
      ],
    },
  ]

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white min-h-screen">
      <div className="mx-auto p-8 container">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="flex justify-center items-center gap-8 mb-8">
            <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
              <img src={viteLogo} className="hover:drop-shadow-lg h-20 transition-all duration-300" alt="Vite logo" />
            </a>
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
              <img src={reactLogo} className="h-20 transition-all animate-spin-slow hover:animate-spin duration-300" alt="React logo" />
            </a>
          </div>
          <h1 className="bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4 font-bold text-transparent text-5xl">
            Vite + React + TailwindCSS + HeadlessUI
          </h1>
          <p className="mx-auto max-w-2xl text-gray-600 text-xl">
            A modern frontend development stack with beautiful UI components and utility-first CSS.
          </p>
        </div>

        {/* Interactive Counter */}
        <div className="bg-white shadow-xl mx-auto mb-12 p-8 rounded-2xl max-w-md">
          <h2 className="mb-4 font-semibold text-gray-800 text-2xl text-center">Interactive Counter</h2>
          <div className="text-center">
            <button 
              onClick={() => setCount((count) => count + 1)}
              className="bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl px-6 py-3 rounded-lg font-semibold text-white hover:scale-105 transition-colors duration-200 transform"
            >
              Count is {count}
            </button>
            <p className="mt-4 text-gray-500">
              Edit <code className="bg-gray-100 px-2 py-1 rounded text-sm">src/App.tsx</code> and save to test HMR
            </p>
          </div>
        </div>

        {/* HeadlessUI Tabs Example */}
        <div className="bg-white shadow-xl p-8 rounded-2xl">
          <h2 className="mb-6 font-semibold text-gray-800 text-2xl">HeadlessUI Tabs Component</h2>
          <TabGroup>
            <TabList className="flex space-x-1 bg-indigo-100 p-1 rounded-xl">
              {categories.map((category) => (
                <Tab
                  key={category.name}
                  className="data-[hover]:bg-white/[0.12] data-[selected]:bg-white data-[selected]:data-[hover]:bg-white ring-opacity-60 data-[selected]:shadow py-2.5 rounded-lg data-[focus]:outline-1 data-[focus]:outline-white focus:outline-none ring-white focus:ring-2 ring-offset-2 ring-offset-indigo-400 w-full font-medium text-indigo-700 text-sm leading-5"
                >
                  {category.name}
                </Tab>
              ))}
            </TabList>
            <TabPanels className="mt-6">
              {categories.map((category, idx) => (
                <TabPanel
                  key={idx}
                  className="bg-gray-50 ring-opacity-60 p-6 rounded-xl focus:outline-none ring-white focus:ring-2 ring-offset-2 ring-offset-indigo-400"
                >
                  <div className="space-y-4">
                    {category.posts.map((post) => (
                      <div key={post.id} className="bg-white shadow p-4 rounded-lg">
                        <h3 className="mb-2 font-semibold text-gray-800 text-lg">{post.title}</h3>
                        <p className="text-gray-600">{post.content}</p>
                      </div>
                    ))}
                  </div>
                </TabPanel>
              ))}
            </TabPanels>
          </TabGroup>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-gray-500">
            Click on the Vite and React logos to learn more
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
