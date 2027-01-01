const recipeData = {"title":"Filipino Chicken Adobo","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Filipino Chicken Adobo`,`Main`,`One of the most amazing Asian chicken thigh recipes I have ever come across. Intense in flavour, but so fast and easy to prepare! Chicken is so tender, it’s like it’s been slow cooked.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '35 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Chicken & Marinade:');
i.add(750, 'g chicken thigh fillets<note-ref>, boneless and skinless, note 1</note-ref>');
i.add(3, ' cloves garlic<note-ref>, minced</note-ref>');
i.add(1/3, ' cup all-purpose / light soy sauce<note-ref>, note 2</note-ref>');
i.add(1/3, ' cup + 2 tbsp white vinegar');
i.add(4, ' bay leaves<note-ref>, fresh, or 3 dried</note-ref>');

i = new ingredient('To Serve:');
i.add(2, ' green onions / scallions<note-ref>, sliced</note-ref>');

i = new ingredient('To Cook:');
i.add(2, ' tbsp vegetable / canola / peanut oil<note-ref>, 1 tbsp + 1 tbsp, separated </note-ref>');
i.add(3, ' cloves garlic<note-ref>, crushed</note-ref>');
i.add(1, ' small brown onion<note-ref>, diced</note-ref>');
i.add(1.5, ' cups water');
i.add(2, ' tbsp brown sugar');
i.add(1, ' tbsp whole black pepper<note-ref>, sub 2 tsp coarse cracked pepper</note-ref>');

m = new method('');
m.add('Combine Chicken & Marinade ingredients in a bowl. Marinate for at least 20 minutes, or up to overnight.');
m.add('Heat 1 tbsp oil in a skillet over high heat. Remove chicken from marinade <note-ref>(reserve marinade)</note-ref> and place in the pan. Sear both sides until browned - about 1 minute on each side. <note-ref>Do not cook the chicken all the way through.</note-ref>');
m.add('Remove chicken and set aside. Heat the remaining oil in the skillet. Add garlic and onion, cook 1&frac12; minutes.');
m.add('Add the reserved marinade, water, sugar and black pepper. Bring it to a simmer then turn heat down to medium high. Simmer 5 minutes.');
m.add('Add chicken smooth side down. Simmer uncovered for 20-25 minutes <note-ref>(no need to stir)</note-ref>, turning chicken at around 15 minutes, until the sauce reduces down to a thick jam-like syrup.');
m.add('If the sauce isn’t thick enough, remove chicken onto a plate and let the sauce simmer by itself <note-ref>(it will thicken much quicker)</note-ref> then return chicken to the skillet to coat in the glaze.');
m.add('Coat chicken in glaze then serve over rice or ' + lnk('Cauliflower Rice.html','Cauliflower Rice'));

n = new notes();
n.add('Do NOT substitute chicken thighs with breast. You need the fat in thighs in order for the sauce to reduce down to a glaze. Can also use bone in thighs, wings or drumsticks <note-ref>(add &frac34; cup water and simmer 30 minutes)</note-ref>. ');
n.add('The best way to achieve the closest result with chicken breast is to add 2 tbsp of any oil to the sauce, take the chicken out once cooked and reduce the sauce right down to become jammy, then smear it on the breast.');
n.add('Do not use dark soy sauce - bottle will be labelled as such if it is. Dark soy is too intense for this sauce once reduced. You probably won’t need all the sauce because it is very strong in flavour. Save the leftovers and use it to make fried rice! It is perfect because it is so strong in flavour so a little bit goes a long way. I used it to make a fried rice with leftover Filipino Chicken Adobo and chopped Asian greens. No other flavourings required!');

n = new nutrition();
n.serve = '407g';
n.energy = '350cal';
n.protein.v = '39g';
n.fat.v = '15g';
n.sfat.v = '3g';
n.chol.v = '178mg';
n.carbs.v = '13g';
n.sugar.v = '7g';
n.fibre.v = '1g';
n.Fe.v = '2mg';
n.Na.v = '1,458mg';
n.K.v = '597mg';
n.Ca.v = '108mg';
n.vitA.v = '59IU';
n.vitC.v = '3mg';
n.show();



