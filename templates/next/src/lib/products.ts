import { styleText } from "util";

// 产品数据类型
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  image: string;
  schema: LowCodeSchema;
}

// 低代码配置项
export interface LowCodeConfig {
  id?: string;
  type: any;
  props: Record<string, any>;
  style?: Record<string, any>;
  children?: LowCodeConfig[];
}

// 低代码 Schema
export interface LowCodeSchema {
  version: string;
  components: LowCodeConfig[];
}

// 模拟产品数据
const productsData: Product[] = [
  {
    id: '4',
    slug: 'ecommerce-home',
    name: '电商首页模板',
    description: '典型的电商平台首页，包含搜索、轮播、分类、商品列表等核心模块',
    price: 0,
    category: 'template',
    tags: ['电商', '首页模板', '低代码'],
    image: 'https://picsum.photos/400/300?random=10',
    schema: {
      version: '1.0.0',
      components: [
        {
          "id": "node-1772443182057-gvwpekryy",
          "type": "Container",
          "props": {
            "direction": "row",
            "justify": "start",
            "align": "start",
            "gap": "md",
            "padding": "md",
            "wrap": false,
            "center": false,
            "options": []
          },
          "children": [
            {
              "id": "node-1772443182057-gvwpekryy",
              "type": "Container",
              "props": {
                "direction": "column",
                "justify": "start",
                "align": "start",
                "gap": "md",
                "padding": "md",
                "wrap": false,
                "center": false,
                "options": []
              },
              "children": [
                {
                  "id": "node-1772443239722-rji6ywf8i",
                  "type": "Input",
                  "props": {
                    "placeholder": "请输入...",
                    "variant": "default",
                    "size": "md",
                    "value": "",
                    "options": []
                  }
                },
                {
                  "id": "node-1772443239722-rji6ywf8i",
                  "type": "Input",
                  "props": {
                    "placeholder": "请输入...",
                    "variant": "default",
                    "size": "md",
                    "value": "",
                    "options": []
                  }
                }
              ]
            },
            {
              "id": "node-1772445462272-msade70id",
              "type": "VideoPreview",
              "style": {
                "background-color": "red"
              },
              "props": {
                "src": "http://www.w3school.com.cn/example/html5/mov_bbb.mp4",
                // "width": "500px",
                // "height": "300px",
                "controls": true,
                "volume": 0.6,
                "options": []
              }
            }
          ]
        }
      ]
    }
  }
];

// 获取所有产品列表
export async function getProducts(): Promise<Product[]> {
  return productsData;
}

// 根据 slug 获取产品详情
export async function getProductBySlug(slug: string): Promise<Product | null> {
  return productsData.find(p => p.slug === slug) || null;
}
