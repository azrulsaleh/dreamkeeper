export const Credits = () => {
	return (
		<section
			id="credits"
			className="
				px-5 py-1 w-full
				border border-primary-10 rounded-2xl
		">
			<div className="flex">
				<div className='flex flex-col gap-5'>
					<h2 className='text-2xl'>Made with care</h2>
					<h3><b>Meet the creators behind Dreamkeeper.</b></h3>
					<p className='text-sm'>We're composers, musicians, artists and dreamers, creating gentle sound worlds to help little ones rest and recharge.</p>
				</div>
				<img
					src={`pictures/07.Credits/credits.webp`}
					alt="Dreamkeeper creators Adam Burgess, Anita Quayle and Bronwyn Rose"
					className="flex h-full w-full"
				/>
			</div>
			<div className="
				border border-primary-10 p-5 rounded-2xl
				flex flex-col place-content-end place-items-end
				divide-y divide-primary-10 gap-5
			">
				{/* <div className="flex w-full place-content-between divide-x pb-5"> */}
				<div className="
					grid grid-cols-3 w-full place-content-between
					divide-x divide-primary-10
					pb-5
				">
					<div className="pr-5">
						<h3 className="text-primary-12">Sound & Production</h3>
						<div className="divide-y divide-primary-8 flex flex-col">
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Jack Prest</p>
								<small className="text-primary-12">Mixing & Mastering</small>
							</div>
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Samantha Van Sluis</p>
								<small className="text-primary-12">Copying</small>
							</div>
						</div>
					</div>
					<div className="px-5">
						<h3 className="text-primary-12">Technology & Research</h3>
						<div className="divide-y divide-primary-8 flex flex-col">
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Azrul Saleh</p>
								<small className="text-primary-12">Software Programming</small>
							</div>
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Dr. Elizabeth Maher</p>
								<small className="text-primary-12">Research Consulting</small>
							</div>
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Dr. Jessica Guy</p>
								<small className="text-primary-12">Research Consulting</small>
							</div>
						</div>
					</div>
					<div className="pl-5">
						<h3 className="text-primary-12">Visuals & Artworks</h3>
						<div className="divide-y divide-primary-8 flex flex-col">
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Kayla Madison</p>
								<small className="text-primary-12">Art Direction</small>
							</div>
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Tinna Guo</p>
								<small className="text-primary-12">Album Artwork</small>
							</div>
							<div className="flex place-content-between place-items-center py-2">
								<p className="text-sm">Placholder</p>
								<small className="text-primary-12">Website Artwork</small>
							</div>
						</div>
					</div>
				</div>
				<img
					src={`pictures/08.CreativeAustraliaAcknowledgement/creativeaustralia.webp`}
					alt="Australian Government and Creative Australia"
					className="h-15 mr-15"
				/>
			</div>
		</section>
	);
}