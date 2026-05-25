import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

export const Route = createFileRoute('/galapagos')({
  component: RouteComponent,
})

function RouteComponent() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const key = import.meta.env.VITE_MAPBOX_KEY

  useEffect(() => {
    if (map.current || !mapContainer.current) return
    mapboxgl.accessToken = key
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/standard',
      projection: 'globe',
      zoom: 1,
      center: [-90.96, -0.74],
    })
    map.current.addControl(new mapboxgl.NavigationControl())
    map.current.scrollZoom.disable()
    map.current.on('style.load', () => {
      map.current!.setFog({})
    })
    return () => {
      map.current?.remove()
      map.current = null
    }
  }, [])
  return (
    <>
      <div
        id="map"
        ref={mapContainer}
        style={{
          position: 'fixed',
          // top: 0,
          // left: 0,
          width: '100vw',
          height: '100vh',
        }}
      />
    </>
  )
}
