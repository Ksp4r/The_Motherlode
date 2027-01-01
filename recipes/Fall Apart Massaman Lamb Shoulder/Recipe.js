const recipeData = {"title":"Fall Apart Massaman Lamb Shoulder","version":"3.0.0","type":"Main","meal":["Main"],"style":["Thai"],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Fall Apart Massaman Lamb Shoulder`);
	h.add(`Fall-apart succulent lamb smothered in a rich massaman curry sauce with melt-in-your-mouth potatoes that will take you 5 minutes to prepare.`);
	h.add(`Made for groups: make up to 4 shoulders at once (serves 25 – 30!), reheats 110% perfectly (unlike lamb leg!), it looks impressive and a crowd pleaser. Plus it's kid friendly because Massaman Curry isn't spicy!`);
}

if(tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Prep Time','5 min');}

{let i = new info('Cook Time','4 hrs 30 min');}

{let i = new info('Rest Time','15 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient();
	i.add(`${measure(2250)}g lamb shoulder`,'bone-in, excess fat trimmed, thin fat layer left, note 1');
	i.add(`${measure(114)}g Maesri Massaman curry paste (${measure(1, 'i')} can)`,'or other brand, note 2');
	i.add(`${measure(400)}g coconut milk`,'full fat, note 3');
	i.add(`${measure(750)}ml chicken stock / broth`,'low sodium');
	i.add(`${measure(1, 'i')} onion`,'halved and wedged 1cm');
	i.add(`${measure(2, 'i')} sinnamon sticks`,`or ${measure(1/2,'i')} tsp powder`);
	i.add(`${measure(2, 'i')} star anise`,'not essential');
	i.add(`${measure(600, 'i')}g small baby potatoes`,'whole, note 4');
}

{let i = new ingredient('To Garnish / Serve:');
	i.add(`${measure(2, 'i')} large red chillis`,'optional, finely sliced diagonally');
	i.add(`${measure(1, 'i')} cup coriander leaves & sprigs`,'highly recommended');
	i.add('Jasmine rice','or basmati');
}

{let m = new method();
	m.add(`Preheat the oven to 220&deg;C. `);
	m.add(`Whisk the curry paste, coconut milk and chicken stock in a pan until smooth. Add the lamb shoulder and turn to coat in the sauce, then leave fat side down.`);
	m.add(`Add the onion, cinnamon sticks, star anise and potatoes around the lamb and cover with foil. Roast for 1 hour.`);
	m.add(`Lower the oven to 180&deg;C and roast for a further 3 hours. <note-ref>Note 5.</note-ref>`);
	m.add(`Remove the foil and use forks to check the meat is 'fall-apart' tender.`);
	m.add(`Turn the lamb over and spoon over the sauce. Bake uncovered for 30 minutes or until deep golden.`);
	m.add(`Rest for 10 - 15 minuts. Spoon off as much or little excess fat as desired and discard. Mix the sauce well <note-ref>it's quite runny.</note-ref> Transfer to a serving dish and, if desired, sprinkle with chilli and coriander before serving. <note-ref>Note 6 for serving styles.</note-ref>`);
}

{let n = new notes();
	n.add(`Small lamb shoulders work too, but there's less meat. There's enough sauce for a shoulder up to ${measure(2500)}g, bone-in. Boneless shoulder is also excellent, ~${measure(1750)}g cut into large baseball sized chunks. Lamb leg (bone in) will also work, but as it's leaner the meat is not as juicy.`);
	n.add(`Maesri is the best massaman curry paste brand, which also happens to be the cheapest. Other good brands include Ayam, Five Tastes and Volcom.`);
	n.add(`Look for coconut milk that is at least 80% coconut for a better coconut flavour, Ayam is good, at 89%.`);
	n.add(`Small, ~3cm potatoes are ideal. Keep them whole or halve, with the skin on. Don't use peeled cubes, as they will disintegrate and make the sauce grainy.`);
	n.add(`The initial high temp will get the heat into the lamb an liquid. This cuts down on roasting time by an hour.`);
	n.add(`<strong>Slow Cooker:</strong> Convenient, but oven roasting results in a better flavour and better caramelisation.`);
		n.sub(`Cook for 10 hours on low.`);
		n.sub(`Transfer everything to a pan, fat side down, and roast for 180&deg;C for 30 minutes.`);
		n.sub(`Turn the lamb and roast for 30 - 45 minutes further until nicely coloured and sauce is reduced.`);
		n.sub(`Remove lamb and reduce sauce further in the oven, if needed.`);
	n.add(`One of the rare roasts that reheats almost 100% perfectly, <note-ref>in fact, the sauce flavour gets better with time,</note-ref> making it excellent for making ahead for gatherings. `);
		n.sub(`Transfer to a ceramic or glass baking dish and fully cool whole, then refrigerate overnight.`);
		n.sub(`Remove from the fridge 2 hours prior and cover losely with foil, then reheat at 180&deg;C for 1 hour.`);
}

{let n = new nutrition();
	n.energy.cals = 478;
	n.carbs.g = 18;
	n.protein.g = 48;
	n.fat.g = 24;
	n.sfat.g = 14;
	n.chol.mg = 142;
	n.Na.mg = 502;
	n.K.mg = 1100;
	n.fibre.g = 3;
	n.sugar.g = 2;
	n.vitA.IU = 2250;
	n.vitC.mg = 18;
	n.Ca.mg = 75;
	n.Fe.mg = 7;
	n.show();
}


