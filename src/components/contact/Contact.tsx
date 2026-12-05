export const Contact = () => {
	return (
		<section className="contact panel" id="contact">
			<div className="flex flex-col gap-5">
				<h2 className="text-4xl leading-8">We'd love to hear from you</h2>
				<p className="text-sm">Have a question, feedback, or just want to say hello? We're here to help.</p>
				<div className="flex text-sm gap-4">
					<span
						className="
							text-3xl bg-primary-10 h-10 w-10 rounded-full
							flex place-content-center place-items-center
					">
						♫
					</span>
					<p>
						Email<br/>
						<span className="text-primary-14">
							hello@dreamkeeper.com
						</span>
					</p>
				</div>
				<div className="flex text-sm gap-4">
					<span
						className="
							text-3xl bg-primary-10 h-10 w-10 rounded-full
							flex place-content-center place-items-center
					">
						♫
					</span>
					<p>
						Response time<br/>
						<span className="text-primary-14">
							We aim to reply within 2-3 business days
						</span>
					</p>
				</div>
			</div>
			<form onSubmit={e=>e.preventDefault()}>
				<label>
					Name<input placeholder="Your name"/>
				</label>
				<label>
					Email<input type="email" placeholder="Your email"/>
				</label>
				<label className="wide">
					Subject<input placeholder="How can we help?"/>
				</label>
				<label className="wide">
					Message<textarea placeholder="Type your message here…"/>
				</label>
				<button className="button wide" type="submit">Send message ➤</button>
				<small className="wide">🔒 We respect your privacy and never share your information.</small>
			</form>
		</section>
	);
}