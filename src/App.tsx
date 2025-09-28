import { useState } from "react";
import {
	img1,
	img2,
	img3,
	img4,
	img5,
	img6,
	img7,
	img8,
	img9,
	img10,
	img11,
} from "./assets/asset";
import Story from "./component/Story";

const dummyImages = [
	{ id: 1, url: img1, isViewed: false },
	{ id: 2, url: img2, isViewed: false },
	{ id: 3, url: img3, isViewed: false },
	{ id: 4, url: img4, isViewed: false },
	{ id: 5, url: img5, isViewed: false },
	{ id: 6, url: img6, isViewed: false },
	{ id: 7, url: img7, isViewed: false },
	{ id: 8, url: img8, isViewed: false },
	{ id: 9, url: img9, isViewed: false },
	{ id: 10, url: img10, isViewed: false },
	{ id: 11, url: img11, isViewed: false },
];

function App() {
	const [isMobile] = useState(window.innerWidth <= 400);
	const [images, setImages] = useState(dummyImages);
	const [isOpen, setIsOpen] = useState(false);
	const [imageId, setImageId] = useState(0);

	const handleViewed = (id: number) => {
		setImages((prev) =>
			prev.map((story, index) =>
				index === id ? { ...story, isViewed: true } : story
			)
		);
	};

	if (!isMobile) {
		return (
			<div className='bg-primary-800 text-white h-full'>
				This App is only built for Mobile
			</div>
		);
	}

	return (
		<div className='bg-primary-800 text-white h-screen p-3'>
			<div className='flex gap-4 overflow-x-auto scrollbar-hide scroll-hidden hide-scrollbar scroll-smooth snap-x snap-mandatory'>
				{images.map((item, index) => (
					<div
						key={item.id}
						className={`size-14 rounded-full border-4 overflow-hidden shrink-0 snap-start ${
							!item.isViewed ? "border-blue-500" : "border-primary-600"
						}`}
					>
						<img
							src={item.url}
							alt='story'
							className='size-full object-cover'
							onClick={() => {
								setImageId(index);
								setIsOpen(true);
							}}
						/>
					</div>
				))}
			</div>

			<Story
				imageId={imageId}
				stories={images}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				onPrev={() => setImageId((prev) => (prev > 0 ? prev - 1 : prev))}
				// onNext={() =>
				// 	setImageId((prev) => (prev < images.length - 1 ? prev + 1 : prev))
				// }
				onNext={(currentIndex: number) =>
					setImageId((prev) =>
						currentIndex < images.length - 1 ? currentIndex + 1 : prev
					)
				}
				onViewed={handleViewed}
			/>
		</div>
	);
}

export default App;
