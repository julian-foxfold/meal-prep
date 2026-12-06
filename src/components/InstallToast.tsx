import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { isIOS, isStandalone, isTouch, useStored } from '@/store'

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}
let pending: BeforeInstallPromptEvent | null = null
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pending = e as BeforeInstallPromptEvent; window.dispatchEvent(new Event('mp-installable')) })
}

/* A toast over the Meals tab: Android and desktop Chrome get the real prompt, iPhone and iPad get the Share sheet steps.
   The X dismisses it for good (mp-install-later). It floats, so it is the one surface that carries a shadow. */
export function InstallToast() {
  const [later, setLater] = useStored<boolean>('mp-install-later', false)
  const [installable, setInstallable] = useState(!!pending)
  const [installed, setInstalled] = useState(isStandalone())

  useEffect(() => {
    const on = () => setInstallable(true)
    const done = () => setInstalled(true)
    window.addEventListener('mp-installable', on)
    window.addEventListener('appinstalled', done)
    return () => { window.removeEventListener('mp-installable', on); window.removeEventListener('appinstalled', done) }
  }, [])

  const ios = isIOS()
  if (installed || later || !(installable || ios)) return null
  const phone = isTouch()

  async function install() {
    if (!pending) return
    await pending.prompt()
    const { outcome } = await pending.userChoice
    pending = null
    if (outcome === 'accepted') setInstalled(true)
  }

  return (
    <section
      aria-labelledby="h-install"
      className="fixed inset-x-4 bottom-[calc(3.5rem+1rem+env(safe-area-inset-bottom))] z-(--z-toast) rounded-card border border-rule bg-paper p-4 shadow-card motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-(--dur-short) sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <h2 id="h-install">{phone ? 'Keep it on your phone' : 'Keep it on this computer'}</h2>
          <p className="text-sm text-ink-2">
            {phone ? 'Add the app to your home screen. It opens full screen and works in the store with no connection.' : 'Install the app. It opens in its own window and works with no connection.'}
          </p>
        </div>
        <Button variant="ghost" size="icon" className="-mt-2 -mr-2 shrink-0" aria-label="Not now" onClick={() => setLater(true)}><X /></Button>
      </div>
      <div className="mt-3">
        {installable ? (
          <Button onClick={install}>{phone ? 'Add to home screen' : 'Install the app'}</Button>
        ) : (
          <Drawer>
            <DrawerTrigger asChild><Button>Add to home screen</Button></DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Add it from Safari</DrawerTitle>
                <DrawerDescription>Three taps, then it lives next to your other apps.</DrawerDescription>
              </DrawerHeader>
              <ol className="list-decimal space-y-2 px-8 pb-2 leading-relaxed text-ink-2">
                <li>Tap the Share button at the bottom of Safari.</li>
                <li>Scroll down and tap “Add to Home Screen”.</li>
                <li>Tap Add in the top corner.</li>
              </ol>
              <DrawerFooter>
                <DrawerClose asChild><Button variant="outline">Done</Button></DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        )}
      </div>
    </section>
  )
}
