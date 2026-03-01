function HeroButton() {
    return (
        <>
            <div className="flex gap-6 items-center pt-7">
                <button className="w-40 h-12 bg-black text-white rounded-4xl cursor-pointer">About us</button>
                <p>Book a call</p>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
            </div>

            <div className="flex items-center gap-4 mt-28">

                <svg
                    width="56"
                    height="56"
                    viewBox="0 0 80 80"
                    className="text-green-600"
                >
                    <circle
                        cx="40"
                        cy="40"
                        r="34"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    />

                    <path
                        d="M30 40 Q40 28 50 40 Q40 52 30 40 Z"
                        fill="currentColor"
                    />
                </svg>

                <span className="text-2xl font-semibold tracking-wide text-green-600">
                    Kindora
                </span>

            </div>
        </>


    )
}
export default HeroButton