import { Box } from "#ascii/client/common";
import { getBoxStyle } from "#ascii/client/box_styles";
import { AbstractDrawFunction } from "#ascii/client/draw/function";
import { Layer } from "#ascii/client/layer";
import { snap } from "#ascii/client/snap";
import { store } from "#ascii/client/store";
import { Vector } from "#ascii/client/vector";

export class DrawBox extends AbstractDrawFunction {
  private startPosition: Vector;

  start(position: Vector) {
    this.startPosition = position;
  }

  move(position: Vector) {
    const layer = new Layer();
    const box = new Box(this.startPosition, position);
    const style = getBoxStyle(store.boxStyle);
    const { chars } = style;

    if (box.right() != box.left()) {
      for (let x = box.left(); x <= box.right(); x++) {
        layer.set(new Vector(x, box.top()), chars.h);
        layer.set(new Vector(x, box.bottom()), chars.h);
      }
    }
    if (box.top() != box.bottom()) {
      for (let y = box.top(); y <= box.bottom(); y++) {
        layer.set(new Vector(box.left(), y), chars.v);
        layer.set(new Vector(box.right(), y), chars.v);
      }
    }

    if (box.left() != box.right() && box.top() != box.bottom()) {
      layer.set(box.topLeft(), chars.tl);
      layer.set(box.topRight(), chars.tr);
      layer.set(box.bottomRight(), chars.br);
      layer.set(box.bottomLeft(), chars.bl);
    }

    // Connect the box to any adjacent lines/boxes (and tidy the junctions),
    // the same way the line tool snaps. Styled boxes stay intact.
    if (style.id === "light") {
      layer.setFrom(snap(layer, store.currentCanvas.committed));
    }

    store.currentCanvas.setScratchLayer(layer);
  }

  end() {
    store.currentCanvas.commitScratch();
  }

  getCursor() {
    return "crosshair";
  }
}
