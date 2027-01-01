const recipeData = {"title":"Garlic Butter Chicken with Spinach & Bacon","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Garlic Butter Chicken with Spinach & Bacon`,`Main`,`This garlic butter chicken recipe with spinach and bacon is rich, creamy, and hearty - everyone will love it!`);

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '25 min');

 i = new serving('Yield', 6, 'Serves');

 i = new info('Derivative', 'Eatwell101');

i = new ingredient('');
i.add(6, ' chicken thighs<note-ref>, boneless and skinless, sub chicken breast</note-ref>');
i.add(2, ' tsp olive oil');
i.add(2, ' tbsp butter');
i.add(6, ' cloves garlic<note-ref>, finely diced</note-ref>');
i.add(1, ' small yellow onion<note-ref>, diced</note-ref>');
i.add(1/3, ' cup chicken broth<note-ref>, or dry white wine</note-ref>');
i.add(0.5, ' cup crispy bacon<note-ref>, chopped</note-ref>');
i.add(440, 'ml milk & thickened cream','combined, 1:1');
i.add(3, ' cups baby spinach leaves');
i.add('Salt and pepper');
i.add(1, ' tsp italian seasoning');
i.add(0.5, ' cup fresh grated parmesan');
i.add('Chilli flakes<note-ref>, optional</note-ref>');
i.add(1, ' tsp cornflour + 1 tbsp water<note-ref>, mixed, optional sauce thickener</note-ref>');

m = new method('');
m.add('Heat the oil in a large skillet over medium heat. Season the chicken thighs on both sides with salt and pepper, and sear in the pan for 5-8 minutes on each side, or until cooked through. Remove chicken from the pan and set aside.');
m.add('Melt the butter in the leftover cooking juices. Add in the onion and garlic and fry until fragrant <note-ref>, about 1 minute</note-ref>. Pour in the chicken stock, and allow to reduce down slightly. Add the crispy bacon and fry for 1-2 minutes to release the flavors.');
m.add('Reduce heat to low heat, add the milk, and bring to a gentle simmer, while stirring occasionally. <note-ref>Make sure to lower the heat to avoid the sauce separating.</note-ref> Add Italian seasoning and season with salt and pepper to your taste.');
m.add('Add in the spinach leaves and allow to wilt in the sauce, then add in the parmesan cheese. Allow sauce to simmer for 1 minute until cheese melts through the sauce. For a thicker sauce, add the cornstarch mixture to the skillet, and continue to simmer while quickly stirring the mixture through until the sauce thickens.');
m.add('Add the cooked chicken back into the pan; sprinkle with chili pepper flakes, and spoon the sauce over each chicken thigh. Serve over pasta, rice, or a low-carb favorite like zoodles, ' + lnk('Cauliflower Rice') + ', or steamed veggies. Enjoy!');



