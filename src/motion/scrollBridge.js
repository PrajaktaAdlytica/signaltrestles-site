let activeScroller=null;
export function setScroller(scroller){activeScroller=scroller}
export function scrollToPosition(top){
 if(activeScroller)activeScroller.scrollTo(top,{immediate:true});
 else window.scrollTo({top,behavior:'instant'});
}
