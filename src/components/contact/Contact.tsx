import { useState, type FormEvent } from 'react';

export const Contact = () => {
	const [status, setStatus] = useState('');
	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);
		// Keep feedback in a live region so submission progress is announced.
		setStatus('Sending…');
		try {
			const response = await fetch('https://formsubmit.co/ajax/azrulsaleh@me.com', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify(Object.fromEntries(data)),
			});
			const result = await response.json() as { success?: boolean | string };
			const serviceAcceptedSubmission = result.success === true || result.success === 'true';
			if (!response.ok || !serviceAcceptedSubmission)
				throw new Error('Submission failed');
			setStatus('Thanks! Your message has been sent.');
			form.reset();
		} catch {
			setStatus('Sorry, your message could not be sent. Please try again later.');
		}
	};

	return (
		<section id="contact" aria-labelledby="contact-heading" className="content-area">
			<div className="contact panel">
				<div className="info">
					<h2 data-reveal id="contact-heading">We'd love to hear from you</h2>
					<p data-reveal>Have a question, feedback, or just want to say hello? We're here to help.</p>
					<div data-reveal className="item">
						<span>♫</span>
						<span>Email</span>
						<a href="mailto:hello@dreamkeeper.com">hello@dreamkeeper.com</a>
					</div>
					<div data-reveal className="item">
						<span>♫</span>
						<span>Response time</span>
						<span style={{color:"var(--color-main-light)"}}>We aim to reply within 2-3 business days</span>
					</div>
				</div>
				<form onSubmit={handleSubmit}>
					<label data-reveal>
						Name
						<input name="name" autoComplete="name" required placeholder="Your name"/>
					</label>
					<label data-reveal>
						Email
						<input name="email" type="email" autoComplete="email" required placeholder="Your email"/>
					</label>
					<label data-reveal className="wide">
						Subject
						<input name="subject" required placeholder="How can we help?"/>
					</label>
					<label data-reveal className="wide">
						Message
						<textarea name="message" required placeholder="Type your message here…"/>
					</label>
					<button data-reveal className="button wide" type="submit">Send message ➤</button>
					<small data-reveal className="wide">🔒 We respect your privacy and never share your information.</small>
					{status && <small className="wide" role="status" aria-live="polite">{status}</small>}
				</form>
			</div>
		</section>
	);
}
