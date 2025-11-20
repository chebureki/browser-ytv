// function upgradeThumbnail(element) {
//   const bg = element.style.backgroundImage;
//   if (!bg) return;
//
//   element.style.backgroundImage = bg.replace(
//     /hqdefault\.jpg/g,
//     'sddefault.jpg'
//   );
// }
//
// new MutationObserver((mutations) => {
//   mutations.forEach((mut) => {
//     if (mut.type === 'childList') {
//       mut.addedNodes.forEach((node) => {
//         if (node instanceof HTMLElement) {
//           if (node.matches('ytlr-thumbnail-details')) {
//             upgradeThumbnail(node);
//           }
//           node.querySelectorAll('ytlr-thumbnail-details').forEach(upgradeThumbnail);
//         }
//       });
//     }
//   });
// }).observe(document.body, { subtree: true, childList: true });
