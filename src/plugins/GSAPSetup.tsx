"use client";

import { useGSAP } from "@gsap/react";
import {
	MorphSVG,
	DrawSVG,
	ScrambleText,
	SplitText,
	GSDevTools,
	Flip,
	ScrollTrigger,
	ScrollSmoother,
} from ".";

/*
Blank component to setup GSAP plugins on the client side at the outermost layout level of the app. Otherwise, it would be needed to make the layout a client component, which is not ideal.
*/

if (typeof window !== undefined) {
	gsap.registerPlugin(
		useGSAP,
		ScrollTrigger,
		ScrollSmoother,
		SplitText,
		MorphSVG,
		DrawSVG,
		ScrambleText,
		GSDevTools,
		Flip
	);
}

export default function GSAPSetup() {
	return <></>;
}
