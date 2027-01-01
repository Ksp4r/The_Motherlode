const recipeData = {"title":"Speedy Mince & Noodle Stir Fry","version":"3.0.0","type":"Main","meal":["Main"],"style":["Asian"],"diet":[],"hero":["Beef Mince"],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Speedy Mince & Noodle Stir Fry`);
	h.add(`Looking for a new way with mince? Stir-fry it with your favourite vegies and slurpy noodles for a dinner that is sure to become a weeknight regular.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','20 min');}

{let i = new info('Cook Time','15 min');}

{let s = new serving('Yield', 4, 'Serves');}

{let i = new ingredient();
	i.add(450, 'g hokkien noodles');
	i.add(1.5, ' tbsp peanut oil');
	i.add(500, 'g Beef mince');
	i.add(1, ' brown onion','cut into thin wedges');
	i.add(3, ' cloves garlic','crushed');
	i.add(300, 'g broccoli','cut into florets');
	i.add(115, 'g baby corn','thinly bias sliced');
	i.add(1, ' carrot','halved, thinly bias sliced');
	i.add(1, ' small red capsicum','cut 1cm');
	i.add(0.25, ' cup soy sauce');
	i.add(0.25, ' cup barbecue sauce');
	i.add(1, ' tsp sesame oil');
	i.add(2, ' green onions','thinly bias sliced');
}

{let m = new method();
	m.add(`Place the noodles in a heatproof bowl and cover with boiling water. Let stand for 2 - 3 minutes or until tender. Separate using a fork and drain.`);
	m.add(`Meanwhile, heat a wok over high heat, add ${measure(1, 'i')} tbsp of peanut oil and swirl to coat. Add the mince and cook, stirring to break up the mince, for 8 minutes or until browned, then transfer the mince to a bowl, draining the fat.`);
	m.add(`Add the remaining peanut oil to the wok and swirl to coat, then add the onion and garlic and stir fry for 1 minute.`);
	m.add(`Add the broccoli, cor carrot and capsicum and stir fry for 3 - 4 minutes or until tender.`);
	m.add(`Return the mince to the wok, add the soy sauce, barbecue sauce and sesame oil and stir fry for a further 1 minute. <note-ref>Note 1.</note-ref> Add the noodles and green onion and stir fry to combine.`);
}

{let n = new notes();
	n.add(`For extra flavour, add ${measure(1, 'i')} tsp Chinese five spice.`);
}

{let n = new nutrition();
	n.energy.cals = 711;
	n.protein.g = 33.4;
	n.fat.g = 36;
	n.sfat.g = 11.2;
	n.carbs.g  =62.4;
	n.sugar.g = 10.5;
	n.Na.g = 1.6;
	n.chol.g = 0.1;
	n.fibre.g = 3.9;
	n.K.mg = 706.7;
	n.Mg.mg = 47.4;
	n.Fe.mg = 3.6;
	n.P.mg = 275.7;
	n.vitA.ug = 946.9;
	n.vitB6.mg = 1;
	n.vitB12.ug = 2.7;
	n.vitC.mg = 65.2;
	n.vitD.ug = 0.1;
	n.vitE.mg = 2.2;
	n.vitK.ug = 66.7;
	n.show();
}


