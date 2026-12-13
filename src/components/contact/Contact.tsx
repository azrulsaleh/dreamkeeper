export const Contact = () => {
	return (
		<section className="content-area" id="contact">
			<div className="contact panel">
				<div className="info">
					<h2>We'd love to hear from you</h2>
					<p>Have a question, feedback, or just want to say hello? We're here to help.</p>
					<div className="item">
						<span>♫</span>
						<span>Email</span>
						<span style={{color:"var(--color-main)"}}>hello@dreamkeeper.com</span>
					</div>
					<div className="item">
						<span>♫</span>
						<span>Response time</span>
						<span style={{color:"var(--color-main)"}}>We aim to reply within 2-3 business days</span>
					</div>
				</div>
				<form onSubmit={e=>e.preventDefault()}>
					<label>
						Name
						<input placeholder="Your name"/>
					</label>
					<label>
						Email
						<input type="email" placeholder="Your email"/>
					</label>
					<label className="wide">
						Subject
						<input placeholder="How can we help?"/>
					</label>
					<label className="wide">
						Message
						<textarea placeholder="Type your message here…"/>
					</label>
					<button className="button wide" type="submit">Send message ➤</button>
					<small className="wide">🔒 We respect your privacy and never share your information.</small>
				</form>
			</div>
		</section>
	);
}