import { Placeholder } from "../../svg/site/Placeholder";

export const Overlay = () => {
	return (
		<>
			<div style={{
				position:"absolute",
				left:"0",
				bottom:"0",
			}}>
				<Placeholder />
			</div>
			<div style={{
				position:"absolute",
				right:"0",
				bottom:"0",
			}}>
				<Placeholder />
			</div>
		</>
	);
}