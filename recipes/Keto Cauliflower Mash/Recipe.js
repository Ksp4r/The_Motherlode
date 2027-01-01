const recipeData = {"title":"Keto Cauliflower Mash","version":"3.0.0","type":"Side","meal":["Side"],"style":["Australian","American","British"],"diet":["Keto"],"hero":["Cauliflower"],"keyword":["Fast","Simple"]}

//Version 3.0.0






{let h = new header(`Keto Cauliflower Mash`);
	h.add(`This Keto Creamy & Buttery Cauliflower Mash is a great substitute for mashed potato, delicious, healthy and Very Easy to Make.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','10 min');}

{let i = new info('Cook Time','10 min');}

{let s = new serving('Yield', 5, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(635, 'g cauliflower','cut into florets');
	i.add(85, 'g butter');
	i.add(1, ' tsp salt');
	i.add(0.5, 'tsp pepper');
}

{let m = new method();
	m.add(`Bring a large pot of water to a boil. Gently add the cauliflower and cook for 5 - 8 minutes until tender.`);
	m.add(`Drain the cauliflower well and return it to the warm pot along with the butter, salt and pepper.`);
	m.add(`Blend the cauliflower with a stick blender until smooth. Allow the mash to rest for 3 minutes and blend a second time. <note-ref>The rest makes the cauliflower extra smooth.</note-ref> Serve and enjoy.`);
}

{let n = new notes();
	n.add(`Keeps in the fridge for up to 3 days, or up to 3 months in the freezer.`);
}

{let n = new nutrition();
	n.energy.cals = 151;
	n.carbs.g = 6;
	n.protein.g = 2;
	n.fat.g = 14;
	n.sfat.g = 9;
	n.chol.mg = 37;
	n.Na.mg = 418;
	n.K.mg = 357;
	n.fibre.g = 3;
	n.sugar.g = 3;
	n.vitA.IU = 450;
	n.vitC.mg = 73.4;
	n.Ca.mg = 30;
	n.Fe.mg = 0.5;
	n.show();
}


