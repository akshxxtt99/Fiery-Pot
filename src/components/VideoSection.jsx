function VideoSection() {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* Red curved background */}
      <div
      className="
      absolute
      top-0
      left-0
      w-full
      h-[400px]
      bg-red-600
      rounded-b-[50%]"
      >
      </div>

      <div className="relative z-10 flex flex-col items-center mt-20">

        <p className="mb-8 text-lg font-semibold">
          We are growing and expanding our footprint everyday
        </p>

        <div
        className="
        w-[850px]
        h-[480px]
        rounded-[40px]
        overflow-hidden
        border-[10px]
        border-white
        shadow-2xl"
        >

        <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/Whi7irE7-ZM"
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
        ></iframe>

        </div>

      </div>

    </section>
  );
}

export default VideoSection;