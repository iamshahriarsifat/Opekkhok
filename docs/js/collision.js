// In diagram units the initial gap is 215. The carts cover it in a 2:1 ratio.
// With the masses shown they then move together at half the blue cart's initial speed.
const play = document.querySelector("#play-collision");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const experiment = document.querySelector(".experiment");
function useMotionPreference() {
  play.hidden = reduced.matches || !experiment.animate || !experiment.getAnimations;
  if (play.hidden) experiment.getAnimations?.({subtree:true}).forEach(animation => animation.cancel());
}
useMotionPreference();
reduced.addEventListener("change", useMotionPreference);
play.addEventListener("click", () => {
  if (play.hidden) return;
  experiment.getAnimations({subtree:true}).forEach(animation => animation.cancel());
  const timing = {duration: 3000, easing: "linear", fill: "forwards"};
  const approach = 215 / 3;
  const travel = (selector, distance) => {
    const move = x => "translateX(" + x + "px)";
    experiment.querySelector(selector).animate([
      {transform: move(0)},
      {transform: move(distance), offset: .5},
      {transform: move(distance + approach * .8), offset: .9},
      {transform: move(distance + approach * .8)}
    ], timing);
  };
  travel(".cart-left", 2 * approach);
  travel(".cart-right", -approach);
  experiment.querySelector(".velocity").animate([
    {opacity: 1}, {opacity: 0, offset: .25}, {opacity: 0}
  ], timing);
  const end = "translateX(" + approach * .8 + "px)";
  experiment.querySelector(".combined").animate([
    {opacity: 0, transform: "none", offset: .5},
    {opacity: 1, offset: .55},
    {opacity: 1, transform: end, offset: .9},
    {opacity: 1, transform: end}
  ], timing);
});
