type VisibilityNode={visible:boolean;parent:VisibilityNode|null};
export function isSceneObjectVisible(object:VisibilityNode){
 for(let node:VisibilityNode|null=object;node;node=node.parent)if(!node.visible)return false;
 return true;
}
