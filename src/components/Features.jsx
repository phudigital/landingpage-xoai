import React from 'react';
import { Leaf, CheckCircle, Truck, Award } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Tự Nhiên',
    description: 'Không sử dụng hóa chất kích thích, an toàn cho sức khỏe',
    color: 'from-leaf-400 to-leaf-600'
  },
  {
    icon: CheckCircle,
    title: 'Chuẩn VietGAP',
    description: 'Đạt chứng nhận an toàn thực phẩm quốc gia',
    color: 'from-green-400 to-green-600'
  },
  {
    icon: Truck,
    title: 'Giao Hàng Nhanh',
    description: 'Tươi ngon từ vườn đến tay bạn trong 24h',
    color: 'from-mango-400 to-mango-600'
  },
  {
    icon: Award,
    title: 'Cam Kết Chất Lượng',
    description: 'Đổi trả miễn phí nếu không hài lòng',
    color: 'from-yellow-400 to-orange-600'
  }
];

const Features = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-leaf-50 via-white to-mango-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="card group hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-leaf-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
