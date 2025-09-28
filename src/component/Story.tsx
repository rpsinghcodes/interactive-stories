import React, { useEffect, useState } from "react";

interface Story {
	id: number;
	url: string;
	isViewed?: boolean;
}

interface StoryProps {
	imageId: number;
	stories: Story[];
	isOpen: boolean;
	onClose: () => void;
	onPrev: () => void;
	onNext: (id: number) => void;
	onViewed: (id: number) => void;
}

const Story: React.FC<StoryProps> = ({
	imageId,
	stories,
	isOpen,
	onClose,
	onPrev,
	onNext,
	onViewed,
}) => {
	const [progress, setProgress] = useState(0);
	const [touchStartY, setTouchStartY] = useState(0);

	useEffect(() => {
		if (!isOpen) return;
		setProgress(0);

		const interval = setInterval(() => {
			setProgress((prev) => {
				if (prev >= 100) {
					clearInterval(interval);

					onViewed(stories[imageId].id);

					onNext(imageId);
					return 100;
				}
				return prev + 2;
			});
		}, 100);

		return () => clearInterval(interval);
	}, [imageId, isOpen]);

	if (!isOpen) return null;

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center'
			onTouchStart={(e) => setTouchStartY(e.touches[0].clientY)}
			onTouchEnd={(e) => {
				const touchEndY = e.changedTouches[0].clientY;
				if (touchEndY - touchStartY > 80) {
					onViewed(stories[imageId].id);
					onClose();
				}
			}}
		>
			<div
				className='absolute inset-0 bg-black/70 backdrop-blur-sm'
				onClick={() => {
					onViewed(stories[imageId].id);
					onClose();
				}}
			/>

			<div className='relative w-full h-full flex items-center justify-center'>
				<div className='absolute top-2 left-0 right-0 flex items-center justify-between px-4 z-30'>
					<button
						onClick={() => {
							onViewed(stories[imageId].id);
							onClose();
						}}
						className='text-white text-2xl font-bold'
					>
						✕
					</button>

					<div className='flex-1 flex gap-1 px-4'>
						{stories.map((_, idx) => (
							<div
								key={idx}
								className='h-1 flex-1 rounded bg-white/30 overflow-hidden'
							>
								<div
									className='h-full bg-white transition-all duration-100 ease-linear'
									style={{
										width:
											idx === imageId
												? `${progress}%`
												: idx < imageId
												? "100%"
												: "0%",
									}}
								/>
							</div>
						))}
					</div>
				</div>

				<img
					src={stories[imageId].url}
					alt='story'
					className='max-h-[90%] w-auto rounded-lg object-cover'
				/>

				<div className='absolute top-0 left-0 h-full w-1/2' onClick={onPrev} />
				<div className='absolute top-0 right-0 h-full w-1/2' onClick={() => onNext(imageId)} />
			</div>
		</div>
	);
};

export default Story;
