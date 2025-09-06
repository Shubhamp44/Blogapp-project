import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'
import appwriteService from '../appwrite/config'

function AllPosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPosts() {
      const result = await appwriteService.getPosts()
      if (result.success) {
        setPosts(result.data)
      } else {
        console.error('Failed to fetch posts', result.error)
      }
      setLoading(false)
    }
    fetchPosts()
  }, [])

  if (loading) return <div className="text-center py-8">Loading posts...</div>
  if (!posts.length) return <div className="text-center py-8">No posts found.</div>

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap -m-2">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default AllPosts
